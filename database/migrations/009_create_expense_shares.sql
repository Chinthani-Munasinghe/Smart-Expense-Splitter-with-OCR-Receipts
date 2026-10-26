-- ============================================================================
-- Migration: 009_create_expense_shares.sql
-- Description: Create expense_shares table for tracking individual liability per expense
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- ============================================================================

CREATE TABLE IF NOT EXISTS expense_shares (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expense_id UUID NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    amount_owed NUMERIC(12,2) NOT NULL CHECK (amount_owed >= 0),
    percentage NUMERIC(5,2) CHECK (percentage IS NULL OR (percentage >= 0 AND percentage <= 100)),
    share_count NUMERIC(10,2) CHECK (share_count IS NULL OR share_count >= 0),
    calculation_method split_method_type NOT NULL,
    is_paid BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_expense_shares_expense_user UNIQUE (expense_id, user_id)
);

-- Trigger to maintain updated_at on expense_shares
DROP TRIGGER IF EXISTS trg_expense_shares_updated_at ON expense_shares;
CREATE TRIGGER trg_expense_shares_updated_at
BEFORE UPDATE ON expense_shares
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();
