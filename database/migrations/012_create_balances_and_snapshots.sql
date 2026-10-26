-- ============================================================================
-- Migration: 012_create_balances_and_snapshots.sql
-- Description: Create member_balances cache table and historical balance_snapshots table
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- Note: member_balances is a performant read-cache. Authoritative truth is
--       always strictly computed from expenses, expense_shares, and settlement_payments.
-- ============================================================================

-- 1. MEMBER BALANCES (CACHED ROLLUP FOR FAST DASHBOARD READS)
CREATE TABLE IF NOT EXISTS member_balances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    total_paid NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    total_owed NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    net_balance NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    last_calculated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_member_balances_group_user UNIQUE (group_id, user_id)
);

-- 2. BALANCE SNAPSHOTS (HISTORICAL REPORTING / AUDIT RECORD OF FINANCIAL CYCLES)
CREATE TABLE IF NOT EXISTS balance_snapshots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    snapshot_date DATE NOT NULL DEFAULT CURRENT_DATE,
    total_paid NUMERIC(12,2) NOT NULL,
    total_owed NUMERIC(12,2) NOT NULL,
    net_balance NUMERIC(12,2) NOT NULL,
    settlement_cycle_id VARCHAR(50),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
