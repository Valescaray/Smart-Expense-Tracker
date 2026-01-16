-- PostgreSQL Indexes for Smart Expense Tracker
-- Version: 1.0.0
-- Description: Indexes for foreign keys and common query patterns

-- Foreign key indexes for join performance
CREATE INDEX idx_budgets_user_id ON budgets(user_id);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_category_id ON transactions(category_id);
CREATE INDEX idx_transactions_account_id ON transactions(account_id);
CREATE INDEX idx_transactions_budget_id ON transactions(budget_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_category_limits_budget_id ON category_limits(budget_id);
CREATE INDEX idx_category_limits_category_id ON category_limits(category_id);
CREATE INDEX idx_financial_goals_user_id ON financial_goals(user_id);
CREATE INDEX idx_goal_contributions_goal_id ON goal_contributions(goal_id);
CREATE INDEX idx_accounts_user_id ON accounts(user_id);
CREATE INDEX idx_categories_user_id ON categories(user_id);

-- Composite indexes for common queries
CREATE INDEX idx_transactions_user_date ON transactions(user_id, transaction_date DESC);
CREATE INDEX idx_transactions_user_category ON transactions(user_id, category_id);
CREATE INDEX idx_budgets_user_dates ON budgets(user_id, start_date, end_date);
CREATE INDEX idx_category_limits_budget_spent ON category_limits(budget_id, spent_amount);

-- Indexes for search and filtering
CREATE INDEX idx_users_firebase_uid ON users(firebase_uid);
CREATE INDEX idx_categories_type ON categories(type);
CREATE INDEX idx_categories_user_type ON categories(user_id, type) WHERE user_id IS NOT NULL;
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_date_type ON transactions(transaction_date, type);
CREATE INDEX idx_budget_history_month ON budget_history(month);
CREATE INDEX idx_goal_contributions_date ON goal_contributions(contribution_date);

