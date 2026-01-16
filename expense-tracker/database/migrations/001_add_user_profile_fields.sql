-- Migration: Add phone_number and profile_image_url to users table
-- Created: 2025-12-02
-- Description: Adds optional fields for user phone number and profile image URL

-- Add phone_number column
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20);

-- Add profile_image_url column
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS profile_image_url TEXT;

-- Add comments for documentation
COMMENT ON COLUMN users.phone_number IS 'User phone number (optional, no SMS verification)';
COMMENT ON COLUMN users.profile_image_url IS 'Firebase Storage URL for user profile image';

-- Rollback instructions (if needed):
-- ALTER TABLE users DROP COLUMN IF EXISTS phone_number;
-- ALTER TABLE users DROP COLUMN IF EXISTS profile_image_url;
