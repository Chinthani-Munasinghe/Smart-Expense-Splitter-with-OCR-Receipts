# SmartSplit Backend Integration Contract & Developer Guide

> **Target Audience:** Ashan (`feature/Ashan`), Daham (`feature/Daham`), Kayoothini (`feature/Kayoothini`)  
> **Author:** Chinthani Munasinghe (`feature/Chinthani`)  
> **Backend Architecture Version:** 1.0.0  

---

## 1. Architectural Overview & Branch Workflow

Each team member develops their module on their dedicated Git feature branch without modifying other members' core logic or merging into `main` prematurely:

| Member | Branch | Module Scope |
| :--- | :--- | :--- |
| **Chinthani** | `feature/Chinthani` | Backend Foundation, PostgreSQL Pool, Auth, User Profile, Migrations Runner |
| **Ashan** | `feature/Ashan` | Groups, Memberships, Invitations |
| **Daham** | `feature/Daham` | Expenses, Expense Items, Receipt Upload & OCR Processing |
| **Kayoothini** | `feature/Kayoothini` | Balances, Settlement Calculation/History, Activity Log |

---

## 2. Canonical User ID & Authentication Strategy

### 2.1 User Identification
- **Table:** `users`
- **Identifier:** `users.id` is a **UUIDv4** string (e.g. `'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'`).
- Always use `UUID` data type in foreign keys when referencing user accounts:
  ```sql
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE
  ```

### 2.2 Protecting Routes (`authenticate` Middleware)
Import the shared authentication middleware into your route files:
```javascript
import { authenticate } from '../middleware/authenticate.js';

// Protect an entire router:
router.use(authenticate);

// Or protect individual routes:
router.post('/groups', authenticate, groupController.createGroup);
```

When authenticated, `req.user` is automatically populated with the safe user record:
```javascript
// req.user contains:
{
  id: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11",
  name: "Chinthani Munasinghe",
  email: "chinthani@example.com",
  avatar_url: "https://...",
  created_at: "2026-10-23T00:00:00.000Z",
  updated_at: "2026-10-23T00:00:00.000Z"
}
```

### 2.3 Token Passing
The backend supports two delivery mechanisms automatically:
1. **Bearer Token:** `Authorization: Bearer <jwt_token>` (recommended for mobile/API clients and Vite frontend).
2. **HTTP-only Cookie:** `cookie: token=<jwt_token>` (automatically attached by browser when `credentials: 'include'` is set).

---

## 3. Database Access & Parameterized Queries

Import the shared connection pool or parameterized `query` function from `src/config/database.js`:
```javascript
import { query, pool } from '../config/database.js';

// Safe parameterized query (RECOMMENDED):
const result = await query(
  'SELECT * FROM groups WHERE created_by = $1 ORDER BY created_at DESC',
  [req.user.id]
);
const userGroups = result.rows;

// For transactions across multiple tables:
const client = await pool.connect();
try {
  await client.query('BEGIN');
  // ... execute queries ...
  await client.query('COMMIT');
} catch (err) {
  await client.query('ROLLBACK');
  throw err;
} finally {
  client.release();
}
```

> ⚠️ **CRITICAL SECURITY RULE:** Never concatenate user input directly into SQL strings. Always use parameterized placeholders (`$1`, `$2`, etc.).

---

## 4. API Response Conventions

Every endpoint must return a consistent JSON response shape.

### 4.1 Success Response (`200 OK`, `201 Created`)
```json
{
  "success": true,
  "message": "Group created successfully",
  "data": {
    "group": {
      "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "name": "Weekend in Ella",
      "category": "Travel & Trip"
    }
  }
}
```

### 4.2 Error Response (`400`, `401`, `403`, `404`, `409`, `500`)
```json
{
  "success": false,
  "message": "Validation error: Please check your input fields",
  "errors": [
    {
      "field": "name",
      "message": "Group name must be at least 3 characters"
    }
  ]
}
```

---

## 5. Centralized Error Handling & Async Controller Pattern

Wrap all controller methods with `asyncHandler`:
```javascript
import asyncHandler from '../utils/asyncHandler.js';
import AppError from '../utils/AppError.js';

export const getGroup = asyncHandler(async (req, res) => {
  const { groupId } = req.params;
  const result = await query('SELECT * FROM groups WHERE id = $1', [groupId]);

  if (result.rowCount === 0) {
    // Throwing AppError automatically sets status code & passes to centralized errorHandler
    throw new AppError('Group not found', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Group retrieved successfully',
    data: { group: result.rows[0] }
  });
});
```

Common status codes:
- `400`: Bad Request / Validation Failure
- `401`: Unauthorized / Missing or Invalid Token
- `403`: Forbidden / Not a member of this group
- `404`: Entity Not Found
- `409`: Conflict / Unique Key Collision
- `500`: Internal Server Error

---

## 6. Request Validation with Zod

Create validators in `src/validators/<module>.validator.js` and apply via `validate()` middleware:
```javascript
// src/validators/group.validator.js
import { z } from 'zod';

export const createGroupSchema = z.object({
  name: z.string().trim().min(3, 'Group name must be at least 3 characters'),
  category: z.string().trim().min(1, 'Category is required')
}).strict();

// src/routes/group.routes.js
import { validate } from '../middleware/validate.js';
import { createGroupSchema } from '../validators/group.validator.js';

router.post('/', validate(createGroupSchema), groupController.createGroup);
```

---

## 7. Migration Naming & Execution

All team members must add database migrations to `database/migrations/` using chronological numeric prefixes:

```
database/migrations/
  001_create_users_table.sql         (Chinthani)
  002_create_groups_tables.sql       (Ashan)
  003_create_expenses_tables.sql     (Daham)
  004_create_settlements_tables.sql  (Kayoothini)
```

### Running Migrations
```bash
npm run migrate
```
The migration runner records applied migrations in `schema_migrations` and applies new ones inside an ACID transaction.

---

## 8. Modular Route Registration in `app.js`

To avoid merge conflicts, each module mounts its own sub-router in `src/app.js`:

```javascript
// In src/app.js:
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Member modules to be mounted when ready:
// app.use('/api/groups', groupRoutes);       // Ashan
// app.use('/api/expenses', expenseRoutes);   // Daham
// app.use('/api/settlements', settlementRoutes); // Kayoothini
```

---

## 9. Base URLs & Environment

- **Backend Base URL:** `http://localhost:5000/api`
- **Frontend URL:** `http://localhost:5173`
- **CORS:** Configured with `credentials: true` for cross-origin authentication with Vite.
