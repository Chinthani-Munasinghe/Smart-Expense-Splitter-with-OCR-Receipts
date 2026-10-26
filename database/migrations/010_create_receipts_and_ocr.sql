-- ============================================================================
-- Migration: 010_create_receipts_and_ocr.sql
-- Description: Create receipts, ocr_results, and ocr_items tables with circular FK resolution
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- ============================================================================

-- 1. RECEIPTS TABLE
CREATE TABLE IF NOT EXISTS receipts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    uploaded_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    expense_id UUID REFERENCES expenses(id) ON DELETE SET NULL,
    file_name VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    file_size BIGINT NOT NULL CHECK (file_size > 0),
    processing_status receipt_status NOT NULL DEFAULT 'UPLOADED',
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Trigger to maintain updated_at on receipts
DROP TRIGGER IF EXISTS trg_receipts_updated_at ON receipts;
CREATE TRIGGER trg_receipts_updated_at
BEFORE UPDATE ON receipts
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

-- Add deferred foreign key constraint on expenses.receipt_id -> receipts.id
DO $$ BEGIN
    ALTER TABLE expenses
    ADD CONSTRAINT fk_expenses_receipt
    FOREIGN KEY (receipt_id) REFERENCES receipts(id) ON DELETE SET NULL;
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. OCR RESULTS TABLE
CREATE TABLE IF NOT EXISTS ocr_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    receipt_id UUID NOT NULL REFERENCES receipts(id) ON DELETE CASCADE,
    raw_text TEXT,
    merchant_name VARCHAR(255),
    merchant_address TEXT,
    merchant_phone VARCHAR(50),
    receipt_number VARCHAR(100),
    receipt_date DATE,
    receipt_time TIME,
    subtotal NUMERIC(12,2) CHECK (subtotal IS NULL OR subtotal >= 0),
    tax NUMERIC(12,2) CHECK (tax IS NULL OR tax >= 0),
    discount NUMERIC(12,2) DEFAULT 0.00,
    total NUMERIC(12,2) NOT NULL CHECK (total >= 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'LKR' REFERENCES currencies(code) ON UPDATE CASCADE,
    confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
    provider VARCHAR(50) DEFAULT 'tesseract_ocr',
    processing_time_ms INTEGER CHECK (processing_time_ms IS NULL OR processing_time_ms >= 0),
    status ocr_status NOT NULL DEFAULT 'RAW',
    discrepancy_notes TEXT[],
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Trigger to maintain updated_at on ocr_results
DROP TRIGGER IF EXISTS trg_ocr_results_updated_at ON ocr_results;
CREATE TRIGGER trg_ocr_results_updated_at
BEFORE UPDATE ON ocr_results
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

-- 3. OCR ITEMS TABLE
CREATE TABLE IF NOT EXISTS ocr_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ocr_result_id UUID NOT NULL REFERENCES ocr_results(id) ON DELETE CASCADE,
    item_name VARCHAR(255) NOT NULL CHECK (char_length(TRIM(item_name)) >= 1),
    quantity NUMERIC(10,3) NOT NULL DEFAULT 1.000 CHECK (quantity > 0),
    unit_price NUMERIC(12,2) NOT NULL,
    total_price NUMERIC(12,2) NOT NULL,
    confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
    raw_text TEXT,
    is_false_discount BOOLEAN NOT NULL DEFAULT false,
    bounding_box JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_ocr_items_price CHECK (total_price >= 0 OR is_false_discount = true)
);
