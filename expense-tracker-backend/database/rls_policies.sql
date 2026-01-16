-- Row-Level Security (RLS) Policies for Smart Expense Tracker
-- Version: 1.0.0
-- Description: RLS policies to ensure users can only access their own data

-- Enable RLS on all user-owned tables
ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE category_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE goal_contributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE budget_history ENABLE ROW LEVEL SECURITY;

-- Note: RLS policies require a function to get the current user_id from JWT token
-- This function should be created based on your authentication setup
-- Example implementation for Firebase JWT:

CREATE OR REPLACE FUNCTION auth.uid() RETURNS UUID AS $$
BEGIN
    -- Extract user_id from JWT token claims
    -- This will need to be customized based on your JWT structure
    -- For Firebase: the 'sub' claim contains the firebase_uid
    RETURN (
        SELECT id FROM users 
        WHERE firebase_uid = current_setting('request.jwt.claims', true)::json->>'sub'
    );
EXCEPTION
    WHEN OTHERS THEN
        RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Budgets policies
CREATE POLICY budgets_user_isolation ON budgets
    FOR ALL 
    USING (user_id = auth.uid());

-- Transactions policies
CREATE POLICY transactions_user_isolation ON transactions
    FOR ALL 
    USING (user_id = auth.uid());

-- Financial Goals policies
CREATE POLICY financial_goals_user_isolation ON financial_goals
    FOR ALL 
    USING (user_id = auth.uid());

-- Accounts policies
CREATE POLICY accounts_user_isolation ON accounts
    FOR ALL 
    USING (user_id = auth.uid());

-- Categories policies (users can see system categories and their own)
CREATE POLICY categories_user_isolation ON categories
    FOR ALL 
    USING (
        is_system = TRUE OR 
        user_id = auth.uid() OR 
        user_id IS NULL
    );

-- Category Limits policies (via budget relationship)
CREATE POLICY category_limits_user_isolation ON category_limits
    FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM budgets 
            WHERE budgets.id = category_limits.budget_id 
            AND budgets.user_id = auth.uid()
        )
    );

-- Goal Contributions policies (via goal relationship)
CREATE POLICY goal_contributions_user_isolation ON goal_contributions
    FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM financial_goals 
            WHERE financial_goals.id = goal_contributions.goal_id 
            AND financial_goals.user_id = auth.uid()
        )
    );

-- Budget History policies (via budget relationship)
CREATE POLICY budget_history_user_isolation ON budget_history
    FOR ALL 
    USING (
        EXISTS (
            SELECT 1 FROM budgets 
            WHERE budgets.id = budget_history.budget_id 
            AND budgets.user_id = auth.uid()
        )
    );

-- Note: The auth.uid() function implementation above is a template
-- You will need to adapt it to your specific authentication mechanism
-- For production, consider using Supabase Auth or implementing proper JWT verification

