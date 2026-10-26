-- ============================================================================
-- Seed: 001_seed_reference_data.sql
-- Description: Seed reference data (currencies and system categories)
-- Environment: Development / Production
-- ============================================================================

-- 1. CURRENCIES
INSERT INTO currencies (code, name, symbol, is_active) VALUES
('LKR', 'Sri Lankan Rupee', 'Rs.', true),
('USD', 'US Dollar', '$', true),
('EUR', 'Euro', '€', true),
('GBP', 'British Pound', '£', true),
('AUD', 'Australian Dollar', 'A$', true),
('SGD', 'Singapore Dollar', 'S$', true),
('INR', 'Indian Rupee', '₹', true)
ON CONFLICT (code) DO UPDATE 
SET name = EXCLUDED.name, symbol = EXCLUDED.symbol, is_active = EXCLUDED.is_active;

-- 2. SYSTEM CATEGORIES
INSERT INTO categories (id, name, icon, description, is_system) VALUES
('d0000001-0000-0000-0000-000000000001', 'Food & Dining', 'utensils', 'Restaurants, cafes, takeout, and meal splits', true),
('d0000001-0000-0000-0000-000000000002', 'Transportation', 'train', 'Trains, buses, tuk-tuks, taxis, and fuel', true),
('d0000001-0000-0000-0000-000000000003', 'Accommodation', 'hotel', 'Hotels, villas, cabins, Airbnb, and guest houses', true),
('d0000001-0000-0000-0000-000000000004', 'Groceries', 'shopping-cart', 'Supermarkets, domestic supplies, and market goods', true),
('d0000001-0000-0000-0000-000000000005', 'Entertainment', 'film', 'Tickets, tours, activities, and sight-seeing entries', true),
('d0000001-0000-0000-0000-000000000006', 'Utilities & Bills', 'zap', 'Electricity, fiber broadband, maintenance, and water', true),
('d0000001-0000-0000-0000-000000000007', 'General / Other', 'tag', 'Miscellaneous shared group expenses', true)
ON CONFLICT (name) DO NOTHING;
