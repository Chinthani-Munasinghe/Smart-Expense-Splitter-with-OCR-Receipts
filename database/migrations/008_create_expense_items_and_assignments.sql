-- ============================================================================
-- Migration: 008_create_expense_items_and_assignments.sql
-- Description: Create expense_items and item_assignments tables for OCR & itemized splitting
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- ============================================================================

-- 1. EXPENSE ITEMS TABLE
CREATE TABLE IF NOT EXISTS expense_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expense_id UUID NOT NULL REFERENCES expenses(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL CHECK (char_length(TRIM(name)) >= 1),
    description TEXT,
    quantity NUMERIC(10,3) NOT NULL DEFAULT 1.000 CHECK (quantity > 0),
    unit_price NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),
    total_price NUMERIC(12,2) NOT NULL CHECK (total_price >= 0),
    category VARCHAR(100),
    tax_amount NUMERIC(12,2) NOT NULL DEFAULT 0.00 CHECK (tax_amount >= 0),
    discount_amount NUMERIC(12,2) NOT NULL DEFAULT 0.00 CHECK (discount_amount >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Trigger to maintain updated_at on expense_items
DROP TRIGGER IF EXISTS trg_expense_items_updated_at ON expense_items;
CREATE TRIGGER trg_expense_items_updated_at
BEFORE UPDATE ON expense_items
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

-- 2. ITEM ASSIGNMENTS TABLE (Assigning receipt items to individual group members)
CREATE TABLE IF NOT EXISTS item_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expense_item_id UUID NOT NULL REFERENCES expense_items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    quantity NUMERIC(10,3) NOT NULL DEFAULT 1.000 CHECK (quantity > 0),
    assigned_amount NUMERIC(12,2) NOT NULL CHECK (assigned_amount >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_item_assignments_item_user UNIQUE (expense_item_id, user_id)
);
