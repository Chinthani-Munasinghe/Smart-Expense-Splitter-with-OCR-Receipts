-- ============================================================================
-- Migration: 015_create_indexes.sql
-- Description: Create targeted B-Tree indexes for foreign keys, lookups, and sorting
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- ============================================================================

-- 1. USERS & AUTHENTICATION
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_is_active ON users(is_active);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_token_hash ON user_sessions(refresh_token_hash);
CREATE INDEX IF NOT EXISTS idx_user_sessions_expires_at ON user_sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_password_reset_user_id ON password_reset_tokens(user_id);
CREATE INDEX IF NOT EXISTS idx_password_reset_token_hash ON password_reset_tokens(token_hash);

-- 2. GROUPS & MEMBERS
CREATE INDEX IF NOT EXISTS idx_groups_created_by ON groups(created_by);
CREATE INDEX IF NOT EXISTS idx_groups_status ON groups(status);
CREATE INDEX IF NOT EXISTS idx_groups_slug ON groups(slug);
CREATE INDEX IF NOT EXISTS idx_group_members_group_id ON group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_group_members_user_id ON group_members(user_id);
CREATE INDEX IF NOT EXISTS idx_group_members_role ON group_members(role);
CREATE INDEX IF NOT EXISTS idx_group_invitations_group_id ON group_invitations(group_id);
CREATE INDEX IF NOT EXISTS idx_group_invitations_email ON group_invitations(email);
CREATE INDEX IF NOT EXISTS idx_group_invitations_token ON group_invitations(token_hash);

-- 3. EXPENSES, PARTICIPANTS, ITEMS & SHARES
CREATE INDEX IF NOT EXISTS idx_expenses_group_id ON expenses(group_id);
CREATE INDEX IF NOT EXISTS idx_expenses_created_by ON expenses(created_by);
CREATE INDEX IF NOT EXISTS idx_expenses_paid_by ON expenses(paid_by);
CREATE INDEX IF NOT EXISTS idx_expenses_expense_date ON expenses(expense_date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category_id ON expenses(category_id);
CREATE INDEX IF NOT EXISTS idx_expenses_status ON expenses(status);
CREATE INDEX IF NOT EXISTS idx_expense_participants_expense_id ON expense_participants(expense_id);
CREATE INDEX IF NOT EXISTS idx_expense_participants_user_id ON expense_participants(user_id);
CREATE INDEX IF NOT EXISTS idx_expense_items_expense_id ON expense_items(expense_id);
CREATE INDEX IF NOT EXISTS idx_item_assignments_item_id ON item_assignments(expense_item_id);
CREATE INDEX IF NOT EXISTS idx_item_assignments_user_id ON item_assignments(user_id);
CREATE INDEX IF NOT EXISTS idx_expense_shares_expense_id ON expense_shares(expense_id);
CREATE INDEX IF NOT EXISTS idx_expense_shares_user_id ON expense_shares(user_id);

-- 4. RECEIPTS & OCR
CREATE INDEX IF NOT EXISTS idx_receipts_group_id ON receipts(group_id);
CREATE INDEX IF NOT EXISTS idx_receipts_uploaded_by ON receipts(uploaded_by);
CREATE INDEX IF NOT EXISTS idx_receipts_expense_id ON receipts(expense_id);
CREATE INDEX IF NOT EXISTS idx_receipts_processing_status ON receipts(processing_status);
CREATE INDEX IF NOT EXISTS idx_ocr_results_receipt_id ON ocr_results(receipt_id);
CREATE INDEX IF NOT EXISTS idx_ocr_items_ocr_result_id ON ocr_items(ocr_result_id);

-- 5. SETTLEMENTS & PAYMENTS
CREATE INDEX IF NOT EXISTS idx_settlements_group_id ON settlements(group_id);
CREATE INDEX IF NOT EXISTS idx_settlements_from_user_id ON settlements(from_user_id);
CREATE INDEX IF NOT EXISTS idx_settlements_to_user_id ON settlements(to_user_id);
CREATE INDEX IF NOT EXISTS idx_settlements_status ON settlements(status);
CREATE INDEX IF NOT EXISTS idx_settlement_payments_settlement_id ON settlement_payments(settlement_id);
CREATE INDEX IF NOT EXISTS idx_settlement_payments_paid_by ON settlement_payments(paid_by);
CREATE INDEX IF NOT EXISTS idx_settlement_payments_received_by ON settlement_payments(received_by);

-- 6. BALANCES & SNAPSHOTS
CREATE INDEX IF NOT EXISTS idx_member_balances_group_id ON member_balances(group_id);
CREATE INDEX IF NOT EXISTS idx_member_balances_user_id ON member_balances(user_id);
CREATE INDEX IF NOT EXISTS idx_balance_snapshots_group_date ON balance_snapshots(group_id, snapshot_date DESC);

-- 7. ACTIVITY & NOTIFICATIONS
CREATE INDEX IF NOT EXISTS idx_activity_history_group_id ON activity_history(group_id);
CREATE INDEX IF NOT EXISTS idx_activity_history_created_at ON activity_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_history_user_id ON activity_history(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, is_read) WHERE is_read = false;
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);

-- 8. ATTACHMENTS
CREATE INDEX IF NOT EXISTS idx_attachments_entity ON attachments(entity_type, entity_id);
