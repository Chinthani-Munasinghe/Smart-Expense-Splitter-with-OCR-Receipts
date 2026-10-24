# SmartSplit — PostgreSQL Database Architecture & Implementation

> Production-grade relational database architecture for **SmartSplit — Smart Expense Splitter with OCR Receipts**. Built with PostgreSQL, designed for university/enterprise-scale multi-user expense management, automated OCR item parsing, split optimization, and immutable audit trails.

---

## 1. Executive Database Summary

- **Database Name**: `smartsplit`
- **Engine**: PostgreSQL 14+
- **Primary Key Strategy**: Universally Unique Identifiers (`UUID` via `gen_random_uuid()` / `pgcrypto`)
- **Monetary Representation**: `NUMERIC(12,2)` strictly (never float/double precision to prevent IEEE 754 rounding errors)
- **Base Currency**: `LKR` (Sri Lankan Rupee) with multi-currency extensibility
- **Timestamp Standard**: UTC (`TIMESTAMPTZ` with microsecond resolution)
- **Total Relational Tables**: 24 tables organized across 8 logical modules
- **Total Reporting Views**: 5 dynamic views for dashboard and reporting
- **Migration Engine**: Idempotent, sequential, transactional migration runner with `schema_migrations` tracking table

---

## 2. Complete Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_PREFERENCES : has
    USERS ||--o{ USER_SESSIONS : maintains
    USERS ||--o{ PASSWORD_RESET_TOKENS : requests
    USERS ||--o{ GROUP_MEMBERS : joins
    USERS ||--o{ GROUPS : creates
    USERS ||--o{ EXPENSES : pays_and_creates
    USERS ||--o{ EXPENSE_PARTICIPANTS : participates
    USERS ||--o{ EXPENSE_SHARES : owes
    USERS ||--o{ ITEM_ASSIGNMENTS : assigned_to
    USERS ||--o{ RECEIPTS : uploads
    USERS ||--o{ SETTLEMENTS : from_and_to
    USERS ||--o{ SETTLEMENT_PAYMENTS : pays_and_receives
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ ACTIVITY_HISTORY : triggers

    CURRENCIES ||--o{ GROUPS : sets_default
    CURRENCIES ||--o{ EXPENSES : denominated_in
    CATEGORIES ||--o{ EXPENSES : categorizes

    GROUPS ||--o{ GROUP_MEMBERS : contains
    GROUPS ||--o{ GROUP_INVITATIONS : issues
    GROUPS ||--o{ EXPENSES : holds
    GROUPS ||--o{ RECEIPTS : attaches
    GROUPS ||--o{ SETTLEMENTS : manages
    GROUPS ||--o{ MEMBER_BALANCES : tracks_cache
    GROUPS ||--o{ BALANCE_SNAPSHOTS : records_cycles
    GROUPS ||--o{ ACTIVITY_HISTORY : logs

    EXPENSES ||--o{ EXPENSE_PARTICIPANTS : involves
    EXPENSES ||--o{ EXPENSE_SHARES : splits_into
    EXPENSES ||--o{ EXPENSE_ITEMS : itemizes
    EXPENSES ||--o| RECEIPTS : backed_by

    EXPENSE_ITEMS ||--o{ ITEM_ASSIGNMENTS : maps_shares

    RECEIPTS ||--o{ OCR_RESULTS : processes_into
    OCR_RESULTS ||--o{ OCR_ITEMS : extracts_line_items

    SETTLEMENTS ||--o{ SETTLEMENT_PAYMENTS : executes_payments
```

---

## 3. Database Modules & Tables Specification

### Module A: User & Authentication

#### 1. `users`
Core user profile entity with lowercase email normalization and hashed credentials.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Unique user identifier |
| `name` | `VARCHAR(255)` | `NOT NULL, CHECK (char_length(TRIM(name)) >= 1)` | Full name |
| `short_name` | `VARCHAR(100)` | Nullable | Preferred display name / nickname |
| `email` | `VARCHAR(255)` | `NOT NULL UNIQUE, CHECK (email = LOWER(email))` | Case-normalized email |
| `password_hash` | `TEXT` | `NOT NULL` | Bcrypt password hash (never raw text) |
| `avatar_url` | `TEXT` | Nullable | Profile photo URL |
| `phone` | `VARCHAR(50)` | Nullable | Contact number (e.g. `+94 77 123 4567`) |
| `bank_details` | `TEXT` | Nullable | Account info for receiving settlements |
| `is_active` | `BOOLEAN` | `NOT NULL DEFAULT true` | Account active status |
| `email_verified` | `BOOLEAN` | `NOT NULL DEFAULT false` | Email verification flag |
| `last_login_at` | `TIMESTAMPTZ` | Nullable | Timestamp of most recent login |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Account creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Auto-updated modification time |

#### 2. `user_preferences`
User localization, currency, notification preferences, and UI theme.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Unique record ID |
| `user_id` | `UUID` | `NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE` | 1-to-1 link to user |
| `default_currency` | `VARCHAR(3)` | `NOT NULL DEFAULT 'LKR'` | Default currency code |
| `language` | `VARCHAR(10)` | `NOT NULL DEFAULT 'en'` | ISO language code |
| `timezone` | `VARCHAR(50)` | `NOT NULL DEFAULT 'Asia/Colombo'` | IANA timezone string |
| `notification_preferences` | `JSONB` | `NOT NULL DEFAULT '{...}'::jsonb` | Notification toggles |
| `theme_preference` | `VARCHAR(20)` | `NOT NULL DEFAULT 'light' CHECK (theme IN ('light','dark','system'))` | App UI appearance |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 3. `user_sessions`
Active device logins and refresh token rotation.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Session identifier |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Associated user |
| `refresh_token_hash` | `VARCHAR(255)` | `NOT NULL` | SHA-256 hash of refresh token |
| `ip_address` | `VARCHAR(45)` | Nullable | Client IP address (IPv4 / IPv6) |
| `user_agent` | `TEXT` | Nullable | Browser / Device user agent string |
| `device_info` | `TEXT` | Nullable | Parsed client device type |
| `expires_at` | `TIMESTAMPTZ` | `NOT NULL, CHECK (expires_at > created_at)` | Expiration timestamp |
| `revoked_at` | `TIMESTAMPTZ` | Nullable | Revocation timestamp if logged out |
| `created_at` / `last_used_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 4. `password_reset_tokens`
Cryptographically secure single-use password recovery tokens.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Token ID |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Associated user |
| `token_hash` | `VARCHAR(255)` | `NOT NULL` | SHA-256 hash of random reset secret |
| `expires_at` | `TIMESTAMPTZ` | `NOT NULL, CHECK (expires_at > created_at)` | Token expiry limit (e.g. 1 hour) |
| `used_at` | `TIMESTAMPTZ` | Nullable | Set when token is redeemed |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Issuance timestamp |

---

### Module B: Groups & Membership

#### 5. `groups`
Shared expense containers (e.g. "Weekend in Ella", "Apartment 4B Colombo").

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Group ID |
| `name` | `VARCHAR(255)` | `NOT NULL, CHECK (char_length(TRIM(name)) >= 1)` | Group title |
| `slug` | `VARCHAR(255)` | `UNIQUE` | URL-friendly slug identifier |
| `description` | `TEXT` | Nullable | Purpose and notes |
| `created_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Group creator |
| `currency` | `VARCHAR(3)` | `NOT NULL DEFAULT 'LKR' REFERENCES currencies(code)` | Base currency |
| `category` | `VARCHAR(100)` | `DEFAULT 'Travel & Trip'` | Category tag |
| `image_url` | `TEXT` | Nullable | Banner or photo URL |
| `status` | `group_status` | `NOT NULL DEFAULT 'ACTIVE'` | `ACTIVE`, `ARCHIVED`, `DELETED` |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 6. `group_members`
Association linking users to groups with role-based access permissions.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Membership ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Group link |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | User link |
| `role` | `group_role` | `NOT NULL DEFAULT 'MEMBER'` | `OWNER`, `ADMIN`, `MEMBER` |
| `status` | `member_status` | `NOT NULL DEFAULT 'ACTIVE'` | `ACTIVE`, `INVITED`, `INACTIVE`, `REMOVED` |
| `joined_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Membership start timestamp |
| *(Composite)* | `UNIQUE (group_id, user_id)` | Prevents duplicate user memberships |

#### 7. `group_invitations`
Email-based and link-based onboarding invitations to groups.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Invitation ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Target group |
| `invited_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Inviter |
| `email` | `VARCHAR(255)` | `NOT NULL` | Recipient email address |
| `token_hash` | `VARCHAR(255)` | `NOT NULL` | SHA-256 invite token hash |
| `status` | `invitation_status`| `NOT NULL DEFAULT 'PENDING'` | `PENDING`, `ACCEPTED`, `DECLINED`, `EXPIRED`, `CANCELLED` |
| `expires_at` | `TIMESTAMPTZ` | `NOT NULL, CHECK (expires_at > created_at)` | Expiration timestamp |
| `accepted_at`| `TIMESTAMPTZ` | Nullable | Timestamp of acceptance |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Creation timestamp |

---

### Module C: Expenses & Splitting

#### 8. `expenses`
Financial transaction headers representing paid communal bills.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Expense ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Group link |
| `created_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | User who recorded entry |
| `paid_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | User who fronted payment |
| `title` | `VARCHAR(255)` | `NOT NULL, CHECK (char_length(TRIM(title)) >= 1)` | Expense title |
| `description`| `TEXT` | Nullable | Detail notes |
| `total_amount`| `NUMERIC(12,2)`| `NOT NULL, CHECK (total_amount > 0)` | Strictly positive monetary sum |
| `currency` | `VARCHAR(3)` | `NOT NULL DEFAULT 'LKR' REFERENCES currencies(code)` | Transaction currency |
| `expense_date`| `DATE` | `NOT NULL DEFAULT CURRENT_DATE` | Date bill occurred |
| `category_id`| `UUID` | `REFERENCES categories(id) ON DELETE SET NULL` | Expense category |
| `receipt_id` | `UUID` | `REFERENCES receipts(id) ON DELETE SET NULL` | Linked physical receipt |
| `split_method`| `split_method_type`| `NOT NULL DEFAULT 'EQUAL'` | `EQUAL`, `EXACT`, `PERCENTAGE`, `SHARES`, `ITEM_BASED` |
| `payment_method`| `VARCHAR(50)` | `DEFAULT 'Cash'` | Card, Cash, Bank Transfer, etc. |
| `notes` | `TEXT` | Nullable | Contextual comments |
| `status` | `expense_status` | `NOT NULL DEFAULT 'ACTIVE'` | `ACTIVE`, `SETTLED`, `CANCELLED` |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 9. `expense_participants`
Enumerates which group members participate in an expense.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Participant link ID |
| `expense_id` | `UUID` | `NOT NULL REFERENCES expenses(id) ON DELETE CASCADE` | Target expense |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Member involved |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Inclusion timestamp |
| *(Composite)*| `UNIQUE (expense_id, user_id)` | Prevents duplicate participant entries |

#### 10. `expense_items`
Itemized receipt line items (e.g. Pizza, Beer, Kottu) parsed from OCR.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Line item ID |
| `expense_id` | `UUID` | `NOT NULL REFERENCES expenses(id) ON DELETE CASCADE` | Parent expense |
| `name` | `VARCHAR(255)` | `NOT NULL, CHECK (char_length(TRIM(name)) >= 1)` | Item description |
| `quantity` | `NUMERIC(10,3)` | `NOT NULL DEFAULT 1.000, CHECK (quantity > 0)` | Purchased units |
| `unit_price` | `NUMERIC(12,2)` | `NOT NULL, CHECK (unit_price >= 0)` | Price per unit |
| `total_price`| `NUMERIC(12,2)` | `NOT NULL, CHECK (total_price >= 0)` | Subtotal line price |
| `category` | `VARCHAR(100)` | Nullable | Item category |
| `tax_amount` | `NUMERIC(12,2)` | `NOT NULL DEFAULT 0.00, CHECK (tax_amount >= 0)` | Allocated tax |
| `discount_amount`| `NUMERIC(12,2)` | `NOT NULL DEFAULT 0.00, CHECK (discount_amount >= 0)` | Allocated discount |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 11. `item_assignments`
Maps which individuals consumed specific receipt items (Item → Person).

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Assignment ID |
| `expense_item_id` | `UUID` | `NOT NULL REFERENCES expense_items(id) ON DELETE CASCADE` | Item |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Assigned user |
| `quantity` | `NUMERIC(10,3)` | `NOT NULL DEFAULT 1.000, CHECK (quantity > 0)` | Portions consumed (e.g. 0.5 for split) |
| `assigned_amount` | `NUMERIC(12,2)` | `NOT NULL, CHECK (assigned_amount >= 0)` | Calculated liability for item |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Assignment time |
| *(Composite)* | `UNIQUE (expense_item_id, user_id)` | Prevents duplicate user assignment per item |

#### 12. `expense_shares`
Definitive individual debt share recorded for each participant on an expense.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Share ID |
| `expense_id` | `UUID` | `NOT NULL REFERENCES expenses(id) ON DELETE CASCADE` | Target expense |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Debtor user |
| `amount_owed` | `NUMERIC(12,2)` | `NOT NULL, CHECK (amount_owed >= 0)` | Exact amount owed in base currency |
| `percentage` | `NUMERIC(5,2)` | `CHECK (percentage BETWEEN 0 AND 100)` | Percentage proportion |
| `share_count` | `NUMERIC(10,2)` | `CHECK (share_count >= 0)` | Ratio units (e.g. 2 shares) |
| `calculation_method`| `split_method_type`| `NOT NULL` | Calculation mode used |
| `is_paid` | `BOOLEAN` | `NOT NULL DEFAULT false` | Direct settlement indicator |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |
| *(Composite)* | `UNIQUE (expense_id, user_id)` | Prevents duplicate shares per member |

---

### Module D: Receipts & OCR

#### 13. `receipts`
Physical receipt image metadata and OCR ingestion state.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Receipt ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Group link |
| `uploaded_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Uploader |
| `expense_id` | `UUID` | `REFERENCES expenses(id) ON DELETE SET NULL` | Associated expense |
| `file_name` | `VARCHAR(255)` | `NOT NULL` | Original filename |
| `file_url` | `TEXT` | `NOT NULL` | Object storage URL (S3 / GCS / Local) |
| `mime_type` | `VARCHAR(100)` | `NOT NULL` | `image/jpeg`, `image/png`, `application/pdf` |
| `file_size` | `BIGINT` | `NOT NULL, CHECK (file_size > 0)` | File byte size |
| `processing_status` | `receipt_status` | `NOT NULL DEFAULT 'UPLOADED'` | `UPLOADED`, `PROCESSING`, `PROCESSED`, `REVIEW_REQUIRED`, `FAILED` |
| `uploaded_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Upload time |
| `processed_at` | `TIMESTAMPTZ` | Nullable | OCR pipeline completion time |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 14. `ocr_results`
Structured financial payload extracted from the receipt by the OCR pipeline.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | OCR Result ID |
| `receipt_id` | `UUID` | `NOT NULL REFERENCES receipts(id) ON DELETE CASCADE` | Linked receipt |
| `raw_text` | `TEXT` | Nullable | Raw OCR text output |
| `merchant_name` | `VARCHAR(255)` | Nullable | Detected merchant (e.g. Ceylon Bites) |
| `merchant_address`| `TEXT` | Nullable | Detected merchant address |
| `merchant_phone` | `VARCHAR(50)` | Nullable | Detected telephone number |
| `receipt_number` | `VARCHAR(100)` | Nullable | Tax invoice / bill number |
| `receipt_date` | `DATE` | Nullable | Parsed bill date |
| `receipt_time` | `TIME` | Nullable | Parsed bill time |
| `subtotal` | `NUMERIC(12,2)` | `CHECK (subtotal >= 0)` | Parsed subtotal |
| `tax` | `NUMERIC(12,2)` | `CHECK (tax >= 0)` | Parsed tax / VAT |
| `discount` | `NUMERIC(12,2)` | `DEFAULT 0.00` | Parsed discount |
| `total` | `NUMERIC(12,2)` | `NOT NULL, CHECK (total >= 0)` | Verified grand total |
| `currency` | `VARCHAR(3)` | `NOT NULL DEFAULT 'LKR' REFERENCES currencies(code)` | Currency |
| `confidence_score`| `NUMERIC(5,2)` | `CHECK (confidence_score BETWEEN 0 AND 100)` | Model confidence (e.g. 99.4%) |
| `provider` | `VARCHAR(50)` | `DEFAULT 'tesseract_ocr'` | OCR engine |
| `processing_time_ms`| `INTEGER` | `CHECK (processing_time_ms >= 0)` | Processing duration |
| `status` | `ocr_status` | `NOT NULL DEFAULT 'RAW'` | `RAW`, `REVIEWED`, `CORRECTED`, `APPROVED` |
| `discrepancy_notes` | `TEXT[]` | Nullable | Array of human review discrepancy notes |
| `metadata` | `JSONB` | `DEFAULT '{}'::jsonb` | Provider-specific debug metadata |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |

#### 15. `ocr_items`
Individual line items detected by OCR before user review and correction.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | OCR Item ID |
| `ocr_result_id` | `UUID` | `NOT NULL REFERENCES ocr_results(id) ON DELETE CASCADE` | Parent OCR result |
| `item_name` | `VARCHAR(255)` | `NOT NULL, CHECK (char_length(TRIM(item_name)) >= 1)` | Detected item name |
| `quantity` | `NUMERIC(10,3)` | `NOT NULL DEFAULT 1.000, CHECK (quantity > 0)` | Detected quantity |
| `unit_price` | `NUMERIC(12,2)` | `NOT NULL` | Detected unit price |
| `total_price` | `NUMERIC(12,2)` | `NOT NULL` | Detected line price |
| `confidence_score`| `NUMERIC(5,2)` | `CHECK (confidence_score BETWEEN 0 AND 100)` | OCR confidence |
| `raw_text` | `TEXT` | Nullable | Raw scanned OCR snippet |
| `is_false_discount`| `BOOLEAN` | `NOT NULL DEFAULT false` | Flag for misread marks (e.g. watermark) |
| `bounding_box` | `JSONB` | Nullable | Coordinate polygon `[x,y,w,h]` |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Creation time |
| *(Check)* | `CHECK (total_price >= 0 OR is_false_discount = true)` | Permits raw negative discounts |

---

### Module E: Balances & Snapshots

#### 16. `member_balances`
High-performance read cache for fast dashboard and group page loads. Authoritative financial truth is always derived from the `v_user_group_balances` view.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Record ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Group link |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Member link |
| `total_paid` | `NUMERIC(12,2)` | `NOT NULL DEFAULT 0.00` | Sum paid upfront |
| `total_owed` | `NUMERIC(12,2)` | `NOT NULL DEFAULT 0.00` | Sum allocated to owe |
| `net_balance` | `NUMERIC(12,2)` | `NOT NULL DEFAULT 0.00` | `total_paid - total_owed` |
| `last_calculated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Last cache sync time |
| *(Composite)* | `UNIQUE (group_id, user_id)` | Unique record per member per group |

#### 17. `balance_snapshots`
Immutable point-in-time financial audit records for historical monthly cycles.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Snapshot ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Group link |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Member link |
| `snapshot_date` | `DATE` | `NOT NULL DEFAULT CURRENT_DATE` | Date of snapshot |
| `total_paid` | `NUMERIC(12,2)` | `NOT NULL` | Historical paid sum |
| `total_owed` | `NUMERIC(12,2)` | `NOT NULL` | Historical owed sum |
| `net_balance` | `NUMERIC(12,2)` | `NOT NULL` | Historical net balance |
| `settlement_cycle_id` | `VARCHAR(50)` | Nullable | Cycle identifier (e.g. `CYCLE-2026-OCT`) |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamp |

---

### Module F: Settlements & Payments

#### 18. `settlements`
Smart settlement suggestions generated by the transaction minimization algorithm.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Settlement ID |
| `group_id` | `UUID` | `NOT NULL REFERENCES groups(id) ON DELETE CASCADE` | Group link |
| `from_user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Debtor paying |
| `to_user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Creditor receiving |
| `amount` | `NUMERIC(12,2)` | `NOT NULL, CHECK (amount > 0)` | Strictly positive transfer amount |
| `currency` | `VARCHAR(3)` | `NOT NULL DEFAULT 'LKR' REFERENCES currencies(code)` | Currency |
| `status` | `settlement_status`| `NOT NULL DEFAULT 'SUGGESTED'` | `SUGGESTED`, `PENDING`, `COMPLETED`, `CANCELLED` |
| `suggested_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Time suggested by algorithm |
| `created_at` / `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamps |
| *(Check)* | `CHECK (from_user_id <> to_user_id)` | **Anti-self-settlement guard** |

#### 19. `settlement_payments`
Manual payment tracking records (Bank Transfer, Cash, Card) verifying debt clearance.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Payment record ID |
| `settlement_id` | `UUID` | `NOT NULL REFERENCES settlements(id) ON DELETE CASCADE` | Parent settlement |
| `paid_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Payer user |
| `received_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Recipient user |
| `amount` | `NUMERIC(12,2)` | `NOT NULL, CHECK (amount > 0)` | Strictly positive paid sum |
| `payment_method` | `payment_method_type`| `NOT NULL DEFAULT 'BANK_TRANSFER'` | `CASH`, `BANK_TRANSFER`, `CARD`, `OTHER` |
| `reference` | `VARCHAR(100)` | Nullable | Receipt reference (e.g. `STL-2026-8924`) |
| `paid_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Transfer timestamp |
| `confirmed_at` | `TIMESTAMPTZ` | Nullable | Recipient verification timestamp |
| `status` | `payment_status` | `NOT NULL DEFAULT 'COMPLETED'` | `PENDING`, `COMPLETED`, `FAILED`, `REJECTED` |
| `notes` | `TEXT` | Nullable | Memo notes |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Record timestamp |
| *(Check)* | `CHECK (paid_by <> received_by)` | **Anti-self-payment guard** |

---

### Module G: Activity & Notifications

#### 20. `activity_history`
Append-only system audit log tracking group actions.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Activity event ID |
| `group_id` | `UUID` | `REFERENCES groups(id) ON DELETE CASCADE` | Associated group |
| `user_id` | `UUID` | `REFERENCES users(id) ON DELETE SET NULL` | User who initiated action |
| `action_type` | `VARCHAR(50)` | `NOT NULL` | `group_created`, `expense_added`, `ocr_corrected`, `settlement_recorded`, etc. |
| `entity_type` | `VARCHAR(50)` | `NOT NULL` | `group`, `expense`, `receipt`, `settlement` |
| `entity_id` | `UUID` | Nullable | Target record ID |
| `description` | `TEXT` | `NOT NULL` | Human-readable activity narrative |
| `reference` | `VARCHAR(100)` | Nullable | Business reference code (e.g. `EXP-4910`) |
| `badge_type` | `VARCHAR(30)` | `DEFAULT 'indigo'` | UI badge styling category |
| `metadata` | `JSONB` | `DEFAULT '{}'::jsonb` | Contextual payload (non-sensitive) |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Event timestamp |

#### 21. `notifications`
In-app and push notification inbox for members.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Notification ID |
| `user_id` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE CASCADE` | Recipient user |
| `type` | `VARCHAR(50)` | `NOT NULL` | `group_invitation`, `expense_added`, `settlement_request`, etc. |
| `title` | `VARCHAR(255)` | `NOT NULL` | Header message |
| `message` | `TEXT` | `NOT NULL` | Detailed notification body |
| `related_entity_type`| `VARCHAR(50)` | Nullable | Target module |
| `related_entity_id` | `UUID` | Nullable | Target ID |
| `is_read` | `BOOLEAN` | `NOT NULL DEFAULT false` | Read status |
| `read_at` | `TIMESTAMPTZ` | Nullable | Read timestamp |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Sent timestamp |

---

### Module H: Supporting Tables

#### 22. `categories`
System and custom expense classification.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Category ID |
| `name` | `VARCHAR(100)` | `NOT NULL UNIQUE` | Category name (e.g. Food & Dining) |
| `icon` | `VARCHAR(50)` | Nullable | Lucide icon name |
| `description` | `TEXT` | Nullable | Scope description |
| `is_system` | `BOOLEAN` | `NOT NULL DEFAULT true` | Built-in system category indicator |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamp |

#### 23. `currencies`
Supported monetary currencies with symbol formatting.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `code` | `VARCHAR(3)` | `PRIMARY KEY` | ISO 4217 currency code (`LKR`, `USD`, `EUR`, etc.) |
| `name` | `VARCHAR(50)` | `NOT NULL` | Currency name |
| `symbol` | `VARCHAR(10)` | `NOT NULL` | Formatting symbol (`Rs.`, `$`, `€`, `£`) |
| `is_active` | `BOOLEAN` | `NOT NULL DEFAULT true` | Active toggle |

#### 24. `attachments`
Generic file and media metadata store.

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` | Attachment ID |
| `uploaded_by` | `UUID` | `NOT NULL REFERENCES users(id) ON DELETE RESTRICT` | Uploader |
| `entity_type` | `VARCHAR(50)` | `NOT NULL` | Related entity type |
| `entity_id` | `UUID` | `NOT NULL` | Related entity ID |
| `file_name` | `VARCHAR(255)` | `NOT NULL` | File name |
| `file_url` | `TEXT` | `NOT NULL` | Remote object storage URL |
| `mime_type` | `VARCHAR(100)` | `NOT NULL` | MIME type |
| `file_size` | `BIGINT` | `NOT NULL, CHECK (file_size > 0)` | Byte size |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT CURRENT_TIMESTAMP` | Timestamp |

---

## 4. Referential Integrity & Deletion Strategy

| Relation | Foreign Key | `ON DELETE` Action | Architectural Rationale |
|---|---|---|---|
| `users` → `user_preferences` | `user_id` | `CASCADE` | User settings should vanish when account is removed |
| `users` → `user_sessions` | `user_id` | `CASCADE` | Active sessions must immediately terminate |
| `users` → `groups` | `created_by` | `RESTRICT` | Cannot delete a user who created active groups with financial activity |
| `users` → `group_members` | `user_id` | `RESTRICT` | Prevents deleting members who hold active financial liabilities |
| `users` → `expenses` | `paid_by` | `RESTRICT` | Preserves historical audit record of who paid communal bills |
| `groups` → `expenses` | `group_id` | `CASCADE` | Purges expenses when a group is explicitly dropped |
| `expenses` → `expense_shares` | `expense_id` | `CASCADE` | Expense shares are tightly coupled children of the expense header |
| `expenses` → `receipts` | `receipt_id` | `SET NULL` | Deleting a receipt image does not destroy the verified monetary expense record |
| `receipts` → `ocr_results` | `receipt_id` | `CASCADE` | OCR parsed results belong exclusively to the source receipt image |
| `settlements` → `settlement_payments` | `settlement_id` | `CASCADE` | Payment receipts track execution of the parent settlement suggestion |
| `groups` → `activity_history` | `group_id` | `CASCADE` | Group activity log is scoped to group lifecycle |
| `users` → `activity_history` | `user_id` | `SET NULL` | Preserves group activity narrative even if a user account is removed |

---

## 5. Indexing & Performance Strategy

Targeted B-Tree indexes created in `015_create_indexes.sql`:

1. **Authentication Lookups**:
   - `idx_users_email` on `users(email)`: Instant O(1) user login lookup
   - `idx_user_sessions_token_hash` on `user_sessions(refresh_token_hash)`: High-speed session verification
2. **Group Scoping & Membership**:
   - `idx_group_members_group_id` on `group_members(group_id)`: Fast member roster queries
   - `idx_group_members_user_id` on `group_members(user_id)`: List all groups a user belongs to
   - Composite unique `(group_id, user_id)`: Prevents duplicate membership scans
3. **Financial Records & Time-series**:
   - `idx_expenses_group_id` on `expenses(group_id)`: Group expense feeds
   - `idx_expenses_expense_date` on `expenses(expense_date DESC)`: Chronological ordering
   - `idx_expense_shares_user_id` on `expense_shares(user_id)`: Personal liability rollups
4. **Settlements & Payments**:
   - `idx_settlements_group_id` on `settlements(group_id)`
   - `idx_settlements_from_user_id` / `to_user_id`: Bilateral debt lookups
5. **Partial Indexes for Real-time UX**:
   - `idx_notifications_user_unread` on `notifications(user_id, is_read) WHERE is_read = false`: Optimized query for unread notification count badge in navigation header.

---

## 6. Authoritative Balance Calculation Architecture

The system enforces strict distinction between:
- **Authoritative Mathematical Derivation (`v_user_group_balances` view)**
- **High-Speed Materialized Read-Cache (`member_balances` table)**

### Formula

For any user $u$ in group $g$:

$$\text{Total Paid} = \sum_{\substack{e \in \text{expenses} \\ e.\text{paid\_by} = u \\ e.\text{status} = \text{'ACTIVE'}}} e.\text{total\_amount}$$

$$\text{Total Owed} = \sum_{\substack{s \in \text{expense\_shares} \\ s.\text{user\_id} = u \\ s.e.\text{status} = \text{'ACTIVE'}}} s.\text{amount\_owed}$$

$$\text{Settlements Sent} = \sum_{\substack{p \in \text{settlement\_payments} \\ p.\text{paid\_by} = u \\ p.\text{status} = \text{'COMPLETED'}}} p.\text{amount}$$

$$\text{Settlements Received} = \sum_{\substack{p \in \text{settlement\_payments} \\ p.\text{received\_by} = u \\ p.\text{status} = \text{'COMPLETED'}}} p.\text{amount}$$

$$\mathbf{Net\ Balance} = (\text{Total Paid} + \text{Settlements Sent}) - (\text{Total Owed} + \text{Settlements Received})$$

- **Positive Net Balance**: User fronted money for the group and is owed money by others.
- **Negative Net Balance**: User consumed more than they fronted and owes money to the group.
- **Zero-Sum Invariant**: For every group: $\sum_{u \in \text{members}} \text{Net Balance}_u = 0.00$ within $\pm 0.01$ LKR tolerance.

---

## 7. Smart Settlement Optimization Algorithm

Instead of a chaotic web of transfers (e.g. 7 separate bilateral debts in mock data), the system executes a **Greedy Minimum Cash Flow Algorithm**:

1. Partition all group members into two heaps:
   - **Creditors**: Net balance $> 0$
   - **Debtors**: Net balance $< 0$
2. Convert all currency amounts to **integer cents** ($1\text{ LKR} = 100\text{ cents}$) to eliminate floating-point drift.
3. Sort Creditors descending by amount owed to them; sort Debtors descending by amount they owe.
4. Two-pointer matching:
   - Match largest debtor with largest creditor.
   - Settle $\min(\text{debt}, \text{credit})$.
   - Deduct settled amount from both parties and advance pointer when balance hits zero.
5. Saves suggested settlements to `settlements` table.

**Example from Demo Seed**:
- Messy web of 7 transactions $\to$ simplified to **exactly 3 clean direct payments**:
  - Chinthani $\to$ Kayoothini: **LKR 2,500.00**
  - Daham $\to$ Ashan: **LKR 3,775.00**
  - Kayoothini $\to$ Ashan: **LKR 1,950.00**
- Total volume reduced from LKR 21,800 to LKR 7,500 (**66% transaction volume reduction**).

---

## 8. Receipt OCR Workflow & Data Flow

```text
[Receipt Image]
     │
     ▼
receipts (UPLOADED)
     │
     ▼ (Async OCR Processing Pipeline)
ocr_results (RAW) + ocr_items (line items with confidence scores)
     │
     ▼ (User Reviews in Web UI: removes false discounts, adds missing lines)
ocr_results (CORRECTED)
     │
     ▼ (Item Assignment Step: Item -> Person)
item_assignments (maps pizza, drinks, kottu to users)
     │
     ▼ (Atomic Transaction Commit)
BEGIN;
  INSERT INTO expenses (...);
  INSERT INTO expense_participants (...);
  INSERT INTO expense_shares (...);
  INSERT INTO expense_items (...);
  INSERT INTO item_assignments (...);
  INSERT INTO activity_history (...);
COMMIT;
```

---

## 9. Migration & Seeding Procedures

### Running Migrations

```bash
# From repository root:
node database/scripts/migrate.js

# Or from backend directory:
npm run migrate
```

### Running Seed Data

```bash
# Seeds reference currencies, categories, and "Weekend in Ella" demo dataset
node database/scripts/seed.js

# Or from backend directory:
npm run seed
```

### Safe Database Reset (Development Only)

> [!CAUTION]
> The reset utility destroys all existing tables and rebuilds from migrations and seeds. It is strictly prevented from executing in `production` environments and requires explicit flag confirmation.

```bash
node database/scripts/reset.js --confirm-dev-reset
```

### Backup & Restore

#### Windows (Command Prompt / PowerShell)
```cmd
:: Create compressed backup:
database\scripts\backup.bat

:: Restore backup:
database\scripts\restore.bat smartsplit_backup_20261024.dump
```

#### Linux / macOS
```bash
# Create compressed backup:
chmod +x database/scripts/backup.sh
./database/scripts/backup.sh

# Restore backup:
chmod +x database/scripts/restore.sh
./database/scripts/restore.sh smartsplit_backup_20261024.dump
```

---

## 10. Automated Tests & Verification

The architecture includes a comprehensive automated test suite in `backend/tests/` running on native Node.js:

```bash
cd backend
npm test
```

### Test Coverage Results

```text
▶ PostgreSQL Database Schema & Integrity Tests
  ✔ Module A: User creation & lowercase unique email enforcement
  ✔ Module B: Group creation and duplicate membership rejection
  ✔ Module C: Non-negative expense amount check constraint
  ✔ Module D: OCR receipts, OCR items, and expense items creation
  ✔ Module F: Preventing self-settlements and negative payments
  ✔ Module G: Notifications and Activity History audit logging
  ✔ Module H: Transaction rollback leaves no partial state upon error
  ✔ Module I: Foreign key cascade and restrict validation
  ✔ Module J: Demo seed data execution & multi-user balance verification
✔ PostgreSQL Database Schema & Integrity Tests

▶ Expense Transactional Integrity & Splits Validation
  ✔ rejects negative or zero total amount before database operation
  ✔ rejects mismatched expense shares when sum does not equal total amount
  ✔ accepts shares matching total within acceptable monetary floating point epsilon
✔ Expense Transactional Integrity & Splits Validation

▶ Smart Settlement Optimization Algorithm
  ✔ optimizes 4-person debt network from multiple debts into minimum transactions
  ✔ handles zero-balance members without generating transactions
  ✔ preserves exact fractional cents arithmetic without float rounding drift
✔ Smart Settlement Optimization Algorithm

15 passed, 0 failed (100% PASS RATE)
```
