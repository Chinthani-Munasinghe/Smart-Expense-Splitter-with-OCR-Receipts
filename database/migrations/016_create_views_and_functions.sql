-- ============================================================================
-- Migration: 016_create_views_and_functions.sql
-- Description: Create reporting views and financial calculation helper views
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- ============================================================================

-- 1. VIEW: v_group_members
-- Provides hydrated group member data with user profile information
CREATE OR REPLACE VIEW v_group_members AS
SELECT 
    gm.id AS membership_id,
    gm.group_id,
    g.name AS group_name,
    g.currency AS group_currency,
    gm.user_id,
    u.name AS user_name,
    u.short_name AS user_short_name,
    u.email AS user_email,
    u.avatar_url,
    u.phone,
    u.bank_details,
    gm.role,
    gm.status,
    gm.joined_at
FROM group_members gm
JOIN groups g ON gm.group_id = g.id
JOIN users u ON gm.user_id = u.id;

-- 2. VIEW: v_expense_summary
-- Provides detailed expense records with payer, category, and items count
CREATE OR REPLACE VIEW v_expense_summary AS
SELECT 
    e.id AS expense_id,
    e.group_id,
    g.name AS group_name,
    e.title,
    e.description,
    e.total_amount,
    e.currency,
    e.expense_date,
    e.paid_by AS payer_id,
    u.name AS payer_name,
    u.short_name AS payer_short_name,
    c.name AS category_name,
    e.split_method,
    e.payment_method,
    e.status,
    e.receipt_id,
    COALESCE(items.cnt, 0) AS items_count,
    COALESCE(shares.cnt, 0) AS participants_count,
    e.created_at,
    e.updated_at
FROM expenses e
JOIN groups g ON e.group_id = g.id
JOIN users u ON e.paid_by = u.id
LEFT JOIN categories c ON e.category_id = c.id
LEFT JOIN (SELECT expense_id, COUNT(*) AS cnt FROM expense_items GROUP BY expense_id) items ON items.expense_id = e.id
LEFT JOIN (SELECT expense_id, COUNT(*) AS cnt FROM expense_shares GROUP BY expense_id) shares ON shares.expense_id = e.id;

-- 3. VIEW: v_user_group_balances
-- Dynamic authoritative balance calculation:
--   total_paid: What the user paid upfront for active expenses
--   total_owed: What the user was allocated to owe for active expenses
--   settlements_sent: Completed cash/bank transfer settlements paid out by this user
--   settlements_received: Completed cash/bank transfer settlements received by this user
--   net_balance: (total_paid + settlements_sent) - (total_owed + settlements_received)
CREATE OR REPLACE VIEW v_user_group_balances AS
WITH user_expense_paid AS (
    SELECT 
        group_id,
        paid_by AS user_id,
        COALESCE(SUM(total_amount), 0.00) AS total_paid
    FROM expenses
    WHERE status = 'ACTIVE'
    GROUP BY group_id, paid_by
),
user_expense_owed AS (
    SELECT 
        e.group_id,
        es.user_id,
        COALESCE(SUM(es.amount_owed), 0.00) AS total_owed
    FROM expense_shares es
    JOIN expenses e ON es.expense_id = e.id
    WHERE e.status = 'ACTIVE'
    GROUP BY e.group_id, es.user_id
),
user_settlements_sent AS (
    SELECT 
        s.group_id,
        sp.paid_by AS user_id,
        COALESCE(SUM(sp.amount), 0.00) AS settlements_sent
    FROM settlement_payments sp
    JOIN settlements s ON sp.settlement_id = s.id
    WHERE sp.status = 'COMPLETED'
    GROUP BY s.group_id, sp.paid_by
),
user_settlements_received AS (
    SELECT 
        s.group_id,
        sp.received_by AS user_id,
        COALESCE(SUM(sp.amount), 0.00) AS settlements_received
    FROM settlement_payments sp
    JOIN settlements s ON sp.settlement_id = s.id
    WHERE sp.status = 'COMPLETED'
    GROUP BY s.group_id, sp.received_by
)
SELECT 
    gm.group_id,
    g.name AS group_name,
    gm.user_id,
    u.name AS user_name,
    u.short_name AS user_short_name,
    COALESCE(uep.total_paid, 0.00) AS total_paid,
    COALESCE(ueo.total_owed, 0.00) AS total_owed,
    COALESCE(uss.settlements_sent, 0.00) AS settlements_sent,
    COALESCE(usr.settlements_received, 0.00) AS settlements_received,
    (
        COALESCE(uep.total_paid, 0.00) + COALESCE(uss.settlements_sent, 0.00)
    ) - (
        COALESCE(ueo.total_owed, 0.00) + COALESCE(usr.settlements_received, 0.00)
    ) AS net_balance,
    g.currency
FROM group_members gm
JOIN groups g ON gm.group_id = g.id
JOIN users u ON gm.user_id = u.id
LEFT JOIN user_expense_paid uep ON gm.group_id = uep.group_id AND gm.user_id = uep.user_id
LEFT JOIN user_expense_owed ueo ON gm.group_id = ueo.group_id AND gm.user_id = ueo.user_id
LEFT JOIN user_settlements_sent uss ON gm.group_id = uss.group_id AND gm.user_id = uss.user_id
LEFT JOIN user_settlements_received usr ON gm.group_id = usr.group_id AND gm.user_id = usr.user_id;

-- 4. VIEW: v_group_balances
-- Aggregated financial status per group
CREATE OR REPLACE VIEW v_group_balances AS
SELECT 
    g.id AS group_id,
    g.name AS group_name,
    g.currency,
    COALESCE(exp.total, 0.00) AS total_spending,
    COALESCE(mem.cnt, 0) AS active_members_count,
    COALESCE(exp.cnt, 0) AS active_expenses_count,
    COALESCE(stl.cnt, 0) AS pending_settlements_count
FROM groups g
LEFT JOIN (
    SELECT group_id, SUM(total_amount) AS total, COUNT(*) AS cnt
    FROM expenses WHERE status = 'ACTIVE' GROUP BY group_id
) exp ON exp.group_id = g.id
LEFT JOIN (
    SELECT group_id, COUNT(*) AS cnt
    FROM group_members WHERE status = 'ACTIVE' GROUP BY group_id
) mem ON mem.group_id = g.id
LEFT JOIN (
    SELECT group_id, COUNT(*) AS cnt
    FROM settlements WHERE status IN ('SUGGESTED', 'PENDING') GROUP BY group_id
) stl ON stl.group_id = g.id;

-- 5. VIEW: v_pending_settlements
-- List of pending or suggested settlements with human-readable user names
CREATE OR REPLACE VIEW v_pending_settlements AS
SELECT 
    s.id AS settlement_id,
    s.group_id,
    g.name AS group_name,
    s.from_user_id,
    u_from.name AS from_user_name,
    u_from.short_name AS from_user_short_name,
    s.to_user_id,
    u_to.name AS to_user_name,
    u_to.short_name AS to_user_short_name,
    s.amount,
    s.currency,
    s.status,
    s.suggested_at,
    s.created_at
FROM settlements s
JOIN groups g ON s.group_id = g.id
JOIN users u_from ON s.from_user_id = u_from.id
JOIN users u_to ON s.to_user_id = u_to.id
WHERE s.status IN ('SUGGESTED', 'PENDING');
