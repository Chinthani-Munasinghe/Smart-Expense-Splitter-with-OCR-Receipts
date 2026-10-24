-- ============================================================================
-- Migration: 001_create_extensions_and_enums.sql
-- Description: Enable required PostgreSQL extensions and create common ENUM types
-- Application: SmartSplit - Smart Expense Splitter with OCR Receipts
-- ============================================================================

-- 1. EXTENSIONS
-- pgcrypto provides cryptographic hashing (digest) and gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUM TYPES
-- Group status
DO $$ BEGIN
    CREATE TYPE group_status AS ENUM ('ACTIVE', 'ARCHIVED', 'DELETED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Group member roles
DO $$ BEGIN
    CREATE TYPE group_role AS ENUM ('OWNER', 'ADMIN', 'MEMBER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Group member membership status
DO $$ BEGIN
    CREATE TYPE member_status AS ENUM ('ACTIVE', 'INVITED', 'INACTIVE', 'REMOVED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Group invitation statuses
DO $$ BEGIN
    CREATE TYPE invitation_status AS ENUM ('PENDING', 'ACCEPTED', 'DECLINED', 'EXPIRED', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Expense split methods
DO $$ BEGIN
    CREATE TYPE split_method_type AS ENUM ('EQUAL', 'EXACT', 'PERCENTAGE', 'SHARES', 'ITEM_BASED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Expense lifecycle statuses
DO $$ BEGIN
    CREATE TYPE expense_status AS ENUM ('ACTIVE', 'SETTLED', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Receipt processing workflow statuses
DO $$ BEGIN
    CREATE TYPE receipt_status AS ENUM ('UPLOADED', 'PROCESSING', 'PROCESSED', 'REVIEW_REQUIRED', 'FAILED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- OCR result review status
DO $$ BEGIN
    CREATE TYPE ocr_status AS ENUM ('RAW', 'REVIEWED', 'CORRECTED', 'APPROVED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Settlement suggestions and lifecycle
DO $$ BEGIN
    CREATE TYPE settlement_status AS ENUM ('SUGGESTED', 'PENDING', 'COMPLETED', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Settlement payment methods
DO $$ BEGIN
    CREATE TYPE payment_method_type AS ENUM ('CASH', 'BANK_TRANSFER', 'CARD', 'OTHER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Settlement payment confirmation status
DO $$ BEGIN
    CREATE TYPE payment_status AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'REJECTED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;
