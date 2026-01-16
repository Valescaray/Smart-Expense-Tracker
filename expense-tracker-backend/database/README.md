# Database Setup Guide

This directory contains all PostgreSQL database schema and migration files for the Smart Expense Tracker application.

## File Structure

- `schema.sql` - Main database schema with all tables, constraints, and triggers
- `indexes.sql` - All database indexes for performance optimization
- `rls_policies.sql` - Row-Level Security policies for data isolation
- `seed_data.sql` - System default categories
- `migrations/` - Versioned migration files

## Setup Instructions

### Prerequisites

- PostgreSQL 12 or higher
- Database user with CREATE privileges
- Database created (e.g., `expense_tracker`)

### Initial Setup

1. **Create the database** (if not already created):
   ```bash
   createdb expense_tracker
   ```

2. **Run the schema**:
   ```bash
   psql -d expense_tracker -f schema.sql
   ```

3. **Create indexes**:
   ```bash
   psql -d expense_tracker -f indexes.sql
   ```

4. **Set up RLS policies**:
   ```bash
   psql -d expense_tracker -f rls_policies.sql
   ```
   **Note:** You may need to customize the `auth.uid()` function based on your authentication setup.

5. **Seed system categories**:
   ```bash
   psql -d expense_tracker -f seed_data.sql
   ```

### Authentication Integration

The schema is designed to work with Firebase Authentication. The `users` table links to Firebase via the `firebase_uid` field.

**Important:** Before enabling RLS policies, you must:

1. Implement proper JWT token verification in your backend API
2. Set the current user context in PostgreSQL session
3. Customize the `auth.uid()` function in `rls_policies.sql` to match your JWT structure

Example JWT claim structure (Firebase):
```json
{
  "sub": "firebase_uid_here",
  "email": "user@example.com"
}
```

### Environment Variables

Your backend API should use these environment variables:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/expense_tracker
DB_HOST=localhost
DB_PORT=5432
DB_NAME=expense_tracker
DB_USER=your_db_user
DB_PASSWORD=your_db_password
```

## Schema Overview

### Core Tables

- **users** - User accounts linked to Firebase Auth
- **categories** - Expense/income categories (system + user-created)
- **accounts** - Payment methods (Debit Card, Bank, Cash, etc.)
- **budgets** - Monthly budgets with limits
- **category_limits** - Spending limits per category within budgets
- **transactions** - Income and expense records
- **financial_goals** - Savings targets
- **goal_contributions** - Contributions toward goals
- **budget_history** - Monthly budget snapshots for analytics

### Relationships

- Users have many: budgets, transactions, accounts, financial_goals, categories
- Budgets have many: category_limits, transactions, budget_history entries
- Categories can belong to: multiple budgets (via category_limits), multiple transactions
- Financial goals have many: goal_contributions

## Backup and Recovery

See the backup plan in the main database design plan document.

## Example Queries

See `../database-design-plan.plan.md` section 9 for example queries.

## Migration Management

For production use, consider using a migration tool:

- **Flyway**: https://flywaydb.org/
- **Liquibase**: https://www.liquibase.org/
- **Node-pg-migrate**: https://github.com/salsita/node-pg-migrate

## Troubleshooting

### UUID Extension Error
If you get an error about uuid extension, ensure you're using PostgreSQL 12+ or install the extension:
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

### RLS Policy Errors
If RLS policies block legitimate queries, check:
1. The `auth.uid()` function is working correctly
2. Your JWT token includes the correct user identifier
3. The session context is set properly

### Permission Errors
Ensure your database user has necessary privileges:
```sql
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_user;
```

## Support

For questions or issues, refer to the main database design plan document or contact the development team.

