# Authentication Setup for RLS Policies

The Row-Level Security (RLS) policies in `rls_policies.sql` require a function to identify the current user. Since this application uses Firebase Authentication, you need to implement a function that extracts the user ID from the Firebase JWT token.

## Option 1: Using Supabase (Recommended if migrating to Supabase)

If you're using Supabase, it provides built-in RLS support with `auth.uid()`. The policies will work as-is if you set up Supabase Auth to use Firebase-compatible tokens.

## Option 2: Custom JWT Implementation

If you're using PostgreSQL directly with a custom backend, you need to:

1. **Verify Firebase JWT tokens in your backend API** before making database queries
2. **Set the user context in PostgreSQL** using one of these methods:

### Method A: Using PostgreSQL session variables

In your backend API, after verifying the JWT:

```sql
-- Set the current user ID in session
SET LOCAL "request.jwt.claims" = '{"sub": "firebase_uid_here"}';
```

Then update the `auth.uid()` function in `rls_policies.sql`:

```sql
CREATE OR REPLACE FUNCTION auth.uid() RETURNS UUID AS $$
BEGIN
    RETURN (
        SELECT id FROM users 
        WHERE firebase_uid = current_setting('request.jwt.claims', true)::json->>'sub'
    );
EXCEPTION
    WHEN OTHERS THEN
        RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### Method B: Using application-level filtering

If RLS is too complex for your setup, you can disable RLS and handle data isolation in your application layer:

```sql
-- Disable RLS (only if handling security in application layer)
ALTER TABLE budgets DISABLE ROW LEVEL SECURITY;
-- Repeat for other tables...
```

Then in your API queries, always filter by `user_id`:

```sql
SELECT * FROM transactions WHERE user_id = $1;
```

## Option 3: PostgreSQL Roles with Firebase UID Mapping

Create a PostgreSQL role for each user and map Firebase UID:

```sql
-- Create role for user
CREATE ROLE user_firebase_uid_here;

-- Grant access only to their own data
ALTER DEFAULT PRIVILEGES FOR ROLE user_firebase_uid_here
    GRANT ALL ON TABLES TO user_firebase_uid_here;

-- Set role before queries
SET ROLE user_firebase_uid_here;
```

## Recommended Approach

For most applications, **Method A with session variables** is recommended:
- Secure: Data isolation at database level
- Flexible: Works with Firebase Auth
- Performant: Minimal overhead

## Testing RLS Policies

To test if RLS is working correctly:

```sql
-- Connect as a test user
SET LOCAL "request.jwt.claims" = '{"sub": "test_firebase_uid"}';

-- Try to query data
SELECT * FROM transactions;

-- Should only return transactions for the user with matching firebase_uid
```

## Production Considerations

1. **Always verify JWT tokens** in your backend API before setting session variables
2. **Use connection pooling** (PgBouncer) - ensure session variables persist
3. **Test RLS policies thoroughly** before deploying to production
4. **Monitor query performance** - RLS adds minimal overhead but should be monitored

## Need Help?

Refer to your backend framework documentation for:
- JWT verification libraries
- Database connection pooling
- Session management

For PostgreSQL-specific RLS documentation:
https://www.postgresql.org/docs/current/ddl-rowsecurity.html

