-- Migration: 001_initial_schema.sql
-- Description: Initial database schema creation
-- Version: 1.0.0
-- Created: 2025-01-XX

-- This migration creates the complete database schema
-- Run schema.sql first, then indexes.sql, then rls_policies.sql

-- Note: This is a placeholder file that references the main schema files
-- In a production environment, you would use a migration tool like Flyway or Liquibase
-- and combine all schema files into versioned migration files

-- To apply this migration:
-- 1. psql -d your_database -f ../schema.sql
-- 2. psql -d your_database -f ../indexes.sql
-- 3. psql -d your_database -f ../rls_policies.sql
-- 4. psql -d your_database -f ../seed_data.sql

SELECT 'Migration 001: Initial schema created. Apply schema.sql, indexes.sql, rls_policies.sql, and seed_data.sql files.';

