-- ============================================================================
-- Seed: 002_seed_demo_weekend_in_ella.sql
-- Description: Realistic development demo seed data representing "Weekend in Ella"
-- Environment: Development / Demo ONLY
-- WARNING: Contains mock credentials and data for demonstration purposes only.
-- ============================================================================

-- 1. SEED USERS (At least 7 users: Ashan, Kayoothini, Chinthani, Rashika, Daham, Senith, Dhanushan)
-- Mock bcrypt hash for 'DemoPass123!' -> $2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N
INSERT INTO users (id, name, short_name, email, password_hash, avatar_url, phone, bank_details, is_active, email_verified) VALUES
('a0000001-0000-0000-0000-000000000001', 'Chinthani Munasinghe', 'Chinthani', 'chinthani@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', '+94 77 123 4567', 'Commercial Bank (8001928374)', true, true),
('a0000001-0000-0000-0000-000000000002', 'Kayoothini Sivanantham', 'Kayoothini', 'kayoothini@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150', '+94 71 987 6543', 'Commercial Bank (8002441920)', true, true),
('a0000001-0000-0000-0000-000000000003', 'Ashan Perera', 'Ashan', 'ashan@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', '+94 76 555 4321', 'Sampath Bank (1002391029)', true, true),
('a0000001-0000-0000-0000-000000000004', 'Daham Bandara', 'Daham', 'daham@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', '+94 70 888 1234', 'Bank of Ceylon (7019283741)', true, true),
('a0000001-0000-0000-0000-000000000005', 'Rashika Jayasuriya', 'Rashika', 'rashika@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', '+94 72 111 2233', 'Commercial Bank (8009871234)', true, true),
('a0000001-0000-0000-0000-000000000006', 'Senith Wickrama', 'Senith', 'senith@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150', '+94 77 333 9988', 'HNB (9018273645)', true, true),
('a0000001-0000-0000-0000-000000000007', 'Dhanushan Raj', 'Dhanushan', 'dhanushan@smartsplit.lk', '$2a$10$3zOqH4G8kQyqJbVb9O5qheX5W0nK6X9F7tK3H8nJ1L5M9Q8P7O6N', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150', '+94 75 444 8822', 'Commercial Bank (8003928172)', true, true)
ON CONFLICT (id) DO NOTHING;

-- 2. USER PREFERENCES
INSERT INTO user_preferences (user_id, default_currency, language, timezone, theme_preference) VALUES
('a0000001-0000-0000-0000-000000000001', 'LKR', 'en', 'Asia/Colombo', 'light'),
('a0000001-0000-0000-0000-000000000002', 'LKR', 'en', 'Asia/Colombo', 'light'),
('a0000001-0000-0000-0000-000000000003', 'LKR', 'en', 'Asia/Colombo', 'dark'),
('a0000001-0000-0000-0000-000000000004', 'LKR', 'en', 'Asia/Colombo', 'light'),
('a0000001-0000-0000-0000-000000000005', 'LKR', 'en', 'Asia/Colombo', 'light'),
('a0000001-0000-0000-0000-000000000006', 'LKR', 'en', 'Asia/Colombo', 'system'),
('a0000001-0000-0000-0000-000000000007', 'LKR', 'en', 'Asia/Colombo', 'light')
ON CONFLICT (user_id) DO NOTHING;

-- 3. SEED GROUPS
INSERT INTO groups (id, name, slug, description, created_by, currency, category, image_url, status) VALUES
('b0000001-0000-0000-0000-000000000001', 'Weekend in Ella', 'weekend-in-ella', 'Scenic hiking, Nine Arch Bridge, and cabin retreat in Ella hill country.', 'a0000001-0000-0000-0000-000000000001', 'LKR', 'Travel & Trip', 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000002', 'Apartment 4B Colombo', 'apartment-expenses', 'Monthly electricity, fiber broadband, maintenance and utilities.', 'a0000001-0000-0000-0000-000000000001', 'LKR', 'Rent & Living', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800', 'ACTIVE')
ON CONFLICT (id) DO NOTHING;

-- 4. GROUP MEMBERSHIP
INSERT INTO group_members (group_id, user_id, role, status) VALUES
-- Weekend in Ella: Chinthani (Owner), Kayoothini, Ashan, Daham
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'OWNER', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002', 'MEMBER', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000003', 'MEMBER', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000004', 'MEMBER', 'ACTIVE'),
-- Apartment 4B Colombo: Chinthani, Kayoothini, Senith, Rashika
('b0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000001', 'OWNER', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002', 'MEMBER', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000006', 'MEMBER', 'ACTIVE'),
('b0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000005', 'MEMBER', 'ACTIVE')
ON CONFLICT (group_id, user_id) DO NOTHING;

-- 5. EXPENSES FOR "WEEKEND IN ELLA"
INSERT INTO expenses (id, group_id, created_by, paid_by, title, description, total_amount, currency, expense_date, category_id, split_method, payment_method, notes, status) VALUES
-- 1) Dinner at Ceylon Bites (LKR 11,000.00, paid by Chinthani)
('c0000001-0000-0000-0000-000000000001', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'Dinner at Ceylon Bites', 'Dinner after Little Adams Peak sunset hike.', 11000.00, 'LKR', '2026-10-18', 'd0000001-0000-0000-0000-000000000001', 'ITEM_BASED', 'Credit Card', 'Includes reviewed OCR items with dessert.', 'ACTIVE'),
-- 2) Ella Scenic Train Tickets (LKR 16,000.00, paid by Ashan)
('c0000001-0000-0000-0000-000000000002', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000003', 'Ella Scenic Train Tickets', 'Kandy to Ella 1st class reserved observation car.', 16000.00, 'LKR', '2026-10-17', 'd0000001-0000-0000-0000-000000000002', 'EQUAL', 'Bank Transfer', '4 tickets @ 4000 each', 'ACTIVE'),
-- 3) Nine Arch Bridge TukTuk Hire (LKR 3,500.00, paid by Daham)
('c0000001-0000-0000-0000-000000000003', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000004', 'Nine Arch Bridge TukTuk Hire', 'Return transfer to Demodara Nine Arch Bridge.', 3500.00, 'LKR', '2026-10-17', 'd0000001-0000-0000-0000-000000000002', 'EQUAL', 'Cash', 'Split equally among 4 passengers', 'ACTIVE'),
-- 4) Cabin Grocery & BBQ Supplies (LKR 12,000.00, paid by Kayoothini)
('c0000001-0000-0000-0000-000000000004', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002', 'Cabin Grocery & BBQ Supplies', 'Cargills Food City Ella town.', 12000.00, 'LKR', '2026-10-16', 'd0000001-0000-0000-0000-000000000004', 'EQUAL', 'Debit Card', 'Charcoal, snacks, chicken, drinks', 'ACTIVE')
ON CONFLICT (id) DO NOTHING;

-- 6. EXPENSE PARTICIPANTS
INSERT INTO expense_participants (expense_id, user_id) VALUES
-- Ceylon Bites: Chinthani, Kayoothini, Ashan
('c0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001'),
('c0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002'),
('c0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000003'),
-- Train: All 4 members
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000001'),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002'),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000003'),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000004'),
-- TukTuk: All 4 members
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000001'),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002'),
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000003'),
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000004'),
-- Groceries: All 4 members
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000001'),
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000002'),
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000003'),
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000004')
ON CONFLICT (expense_id, user_id) DO NOTHING;

-- 7. EXPENSE SHARES (Total matches expense total)
INSERT INTO expense_shares (expense_id, user_id, amount_owed, percentage, calculation_method, is_paid) VALUES
-- Ceylon Bites (11000 total): Chinthani (4050), Kayoothini (3750), Ashan (3200)
('c0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 4050.00, 36.82, 'ITEM_BASED', true),
('c0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 3750.00, 34.09, 'ITEM_BASED', false),
('c0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000003', 3200.00, 29.09, 'ITEM_BASED', false),
-- Train Tickets (16000 total): 4000 each
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000001', 4000.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000002', 4000.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000003', 4000.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000004', 4000.00, 25.00, 'EQUAL', true),
-- TukTuk (3500 total): 875 each
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000001', 875.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000002', 875.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000003', 875.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000004', 875.00, 25.00, 'EQUAL', true),
-- Groceries (12000 total): 3000 each
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000001', 3000.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000002', 3000.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000003', 3000.00, 25.00, 'EQUAL', true),
('c0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000004', 3000.00, 25.00, 'EQUAL', true)
ON CONFLICT (expense_id, user_id) DO NOTHING;

-- 8. RECEIPTS & OCR RESULTS
INSERT INTO receipts (id, group_id, uploaded_by, expense_id, file_name, file_url, mime_type, file_size, processing_status) VALUES
('e0000001-0000-0000-0000-000000000001', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'c0000001-0000-0000-0000-000000000001', 'ceylon-bites-08oct.jpg', 'https://storage.smartsplit.lk/receipts/ceylon-bites-08oct.jpg', 'image/jpeg', 1887436, 'PROCESSED')
ON CONFLICT (id) DO NOTHING;

-- Update expense with receipt foreign key
UPDATE expenses SET receipt_id = 'e0000001-0000-0000-0000-000000000001' WHERE id = 'c0000001-0000-0000-0000-000000000001';

-- OCR Structured Result
INSERT INTO ocr_results (id, receipt_id, raw_text, merchant_name, merchant_address, merchant_phone, receipt_number, receipt_date, receipt_time, subtotal, tax, discount, total, currency, confidence_score, status, discrepancy_notes) VALUES
('f0000001-0000-0000-0000-000000000001', 'e0000001-0000-0000-0000-000000000001', 
'CEYLON BITES RESTO\nPassara Road, Ella\nTel: +94 57 222 8991\nDate: 18/10/2026 20:42\nMargherita Pizza 1800\nGinger Beer 2x 900\nPasta Carbonara 2600\nGrilled Chicken Platter 3250\nPromo Discount -500\nSubtotal 10000\nTax 1000\nTotal 10500',
'Ceylon Bites - Ella Resto', 'Passara Road, Ella, Uva Province, Sri Lanka', '+94 57 222 8991', 'REC-2026-0842', '2026-10-18', '20:42:00', 10000.00, 1000.00, -500.00, 11000.00, 'LKR', 99.40, 'CORRECTED', 
ARRAY['False discount detected on line 5 (water mark misread as promo code -500).', 'Handwritten dessert order on bottom margin was corrected to Chocolate Lava Cake (1450).'])
ON CONFLICT (id) DO NOTHING;

-- OCR Items (With false discount flagged and dessert corrected)
INSERT INTO ocr_items (ocr_result_id, item_name, quantity, unit_price, total_price, confidence_score, raw_text, is_false_discount) VALUES
('f0000001-0000-0000-0000-000000000001', 'Margherita Pizza', 1, 1800.00, 1800.00, 99.00, 'Margherita Pizza 1800', false),
('f0000001-0000-0000-0000-000000000001', 'Ginger Beer (2x)', 2, 450.00, 900.00, 98.00, 'Ginger Beer 2x 900', false),
('f0000001-0000-0000-0000-000000000001', 'Pasta Carbonara', 1, 2600.00, 2600.00, 97.00, 'Pasta Carbonara 2600', false),
('f0000001-0000-0000-0000-000000000001', 'Grilled Chicken Platter', 1, 3250.00, 3250.00, 96.00, 'Grilled Chicken Platter 3250', false),
('f0000001-0000-0000-0000-000000000001', 'Promo Discount Code', 1, -500.00, -500.00, 78.00, 'Promo Discount -500', true),
('f0000001-0000-0000-0000-000000000001', 'Chocolate Lava Cake', 1, 1450.00, 1450.00, 95.00, 'Handwritten bottom: Lava Cake 1450', false);

-- 9. EXPENSE ITEMS & ITEM ASSIGNMENTS (Connecting Receipt Items to Members)
INSERT INTO expense_items (id, expense_id, name, quantity, unit_price, total_price, tax_amount) VALUES
('10000001-0000-0000-0000-000000000001', 'c0000001-0000-0000-0000-000000000001', 'Margherita Pizza', 1, 1800.00, 1800.00, 180.00),
('10000001-0000-0000-0000-000000000002', 'c0000001-0000-0000-0000-000000000001', 'Ginger Beer (2x)', 2, 450.00, 900.00, 90.00),
('10000001-0000-0000-0000-000000000003', 'c0000001-0000-0000-0000-000000000001', 'Pasta Carbonara', 1, 2600.00, 2600.00, 260.00),
('10000001-0000-0000-0000-000000000004', 'c0000001-0000-0000-0000-000000000001', 'Grilled Chicken Platter', 1, 3250.00, 3250.00, 325.00),
('10000001-0000-0000-0000-000000000005', 'c0000001-0000-0000-0000-000000000001', 'Chocolate Lava Cake', 1, 1450.00, 1450.00, 145.00)
ON CONFLICT (id) DO NOTHING;

-- Item assignments to users (Item -> Person)
INSERT INTO item_assignments (expense_item_id, user_id, quantity, assigned_amount) VALUES
-- Pizza shared by Chinthani & Kayoothini (900 each)
('10000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 0.5, 900.00),
('10000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 0.5, 900.00),
-- Ginger Beer shared by Ashan & Daham (450 each)
('10000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000003', 1.0, 450.00),
('10000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000004', 1.0, 450.00),
-- Carbonara shared by Ashan & Kayoothini (1300 each)
('10000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000003', 0.5, 1300.00),
('10000001-0000-0000-0000-000000000003', 'a0000001-0000-0000-0000-000000000002', 0.5, 1300.00),
-- Grilled Chicken shared by Chinthani & Daham (1625 each)
('10000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000001', 0.5, 1625.00),
('10000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000004', 0.5, 1625.00),
-- Lava cake assigned to Ashan (1450)
('10000001-0000-0000-0000-000000000005', 'a0000001-0000-0000-0000-000000000003', 1.0, 1450.00)
ON CONFLICT (expense_item_id, user_id) DO NOTHING;

-- 10. SETTLEMENT SUGGESTIONS & RECORDED PAYMENTS
-- Smart Split optimized settlement transactions
INSERT INTO settlements (id, group_id, from_user_id, to_user_id, amount, currency, status, suggested_at) VALUES
('20000001-0000-0000-0000-000000000001', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 2500.00, 'LKR', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '1 hour'),
('20000001-0000-0000-0000-000000000002', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000004', 'a0000001-0000-0000-0000-000000000003', 3775.00, 'LKR', 'SUGGESTED', CURRENT_TIMESTAMP),
('20000001-0000-0000-0000-000000000003', 'b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 'a0000001-0000-0000-0000-000000000003', 1950.00, 'LKR', 'SUGGESTED', CURRENT_TIMESTAMP)
ON CONFLICT (id) DO NOTHING;

-- Recorded settlement payment for the completed settlement
INSERT INTO settlement_payments (id, settlement_id, paid_by, received_by, amount, payment_method, reference, paid_at, confirmed_at, status, notes) VALUES
('30000001-0000-0000-0000-000000000001', '20000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000002', 2500.00, 'BANK_TRANSFER', 'STL-2026-8924', CURRENT_TIMESTAMP - INTERVAL '45 minutes', CURRENT_TIMESTAMP - INTERVAL '30 minutes', 'COMPLETED', 'Commercial Bank Online Transfer ref 8924')
ON CONFLICT (id) DO NOTHING;

-- 11. AUDIT ACTIVITY HISTORY
INSERT INTO activity_history (group_id, user_id, action_type, entity_type, entity_id, description, reference, badge_type) VALUES
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'settlement_recorded', 'settlement', '20000001-0000-0000-0000-000000000001', 'Chinthani recorded settlement with Kayoothini Sivanantham (Rs. 2,500)', 'STL-2026-8924', 'success'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'ocr_corrected', 'receipt', 'e0000001-0000-0000-0000-000000000001', 'Ceylon Bites - Ella Resto: Added Lava Cake (LKR 1,450), removed false discount', 'OCR-8821', 'indigo'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'expense_added', 'expense', 'c0000001-0000-0000-0000-000000000001', 'Chinthani added Dinner at Ceylon Bites (LKR 11,000)', 'EXP-4910', 'amber'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000003', 'expense_added', 'expense', 'c0000001-0000-0000-0000-000000000002', 'Ashan added Ella Scenic Train Tickets (LKR 16,000)', 'EXP-4902', 'success'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000004', 'expense_added', 'expense', 'c0000001-0000-0000-0000-000000000003', 'Daham added Nine Arch Bridge TukTuk Hire (LKR 3,500)', 'EXP-4899', 'success'),
('b0000001-0000-0000-0000-000000000001', 'a0000001-0000-0000-0000-000000000001', 'group_created', 'group', 'b0000001-0000-0000-0000-000000000001', 'Chinthani created group "Weekend in Ella"', 'GRP-1044', 'indigo');

-- 12. NOTIFICATIONS
INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id, is_read) VALUES
('a0000001-0000-0000-0000-000000000001', 'settlement_completed', 'Settlement Confirmed', 'Kayoothini confirmed receipt of LKR 2,500.00 via Bank Transfer.', 'settlement', '20000001-0000-0000-0000-000000000001', true),
('a0000001-0000-0000-0000-000000000001', 'expense_added', 'New Group Expense', 'Ashan added "Ella Scenic Train Tickets" (LKR 16,000.00).', 'expense', 'c0000001-0000-0000-0000-000000000002', false),
('a0000001-0000-0000-0000-000000000002', 'settlement_received', 'Settlement Received', 'Chinthani marked LKR 2,500.00 as paid to your Commercial Bank account.', 'settlement', '20000001-0000-0000-0000-000000000001', false);
