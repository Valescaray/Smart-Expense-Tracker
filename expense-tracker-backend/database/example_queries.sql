-- Example Queries for Smart Expense Tracker
-- Version: 1.0.0
-- Description: Common queries for application use cases

-- ============================================
-- BUDGET QUERIES
-- ============================================

-- Get user's current month budget summary
SELECT 
    b.id,
    b.name,
    b.total_limit,
    COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as spent,
    b.total_limit - COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as remaining
FROM budgets b
LEFT JOIN transactions t ON t.budget_id = b.id 
    AND DATE_TRUNC('month', t.transaction_date) = DATE_TRUNC('month', CURRENT_DATE)
WHERE b.user_id = $1
    AND CURRENT_DATE BETWEEN b.start_date AND b.end_date
GROUP BY b.id, b.name, b.total_limit;

-- Get all budgets for a user with summary
SELECT 
    b.id,
    b.name,
    b.total_limit,
    b.start_date,
    b.end_date,
    COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as spent,
    ROUND((COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) / b.total_limit * 100), 2) as percent_spent
FROM budgets b
LEFT JOIN transactions t ON t.budget_id = b.id
WHERE b.user_id = $1
GROUP BY b.id, b.name, b.total_limit, b.start_date, b.end_date
ORDER BY b.created_at DESC;

-- ============================================
-- TRANSACTION QUERIES
-- ============================================

-- Get transactions for a specific month with category and account details
SELECT 
    t.id,
    t.amount,
    t.type,
    t.transaction_date,
    t.transaction_time,
    t.description,
    c.name as category_name,
    c.icon as category_icon,
    a.name as account_name,
    a.type as account_type
FROM transactions t
JOIN categories c ON t.category_id = c.id
JOIN accounts a ON t.account_id = a.id
WHERE t.user_id = $1
    AND DATE_TRUNC('month', t.transaction_date) = $2
ORDER BY t.transaction_date DESC, t.transaction_time DESC;

-- Get recent transactions (last 10)
SELECT 
    t.id,
    t.amount,
    t.type,
    t.transaction_date,
    t.transaction_time,
    t.description,
    c.name as category_name,
    a.name as account_name
FROM transactions t
JOIN categories c ON t.category_id = c.id
JOIN accounts a ON t.account_id = a.id
WHERE t.user_id = $1
ORDER BY t.transaction_date DESC, t.transaction_time DESC
LIMIT 10;

-- Get transactions filtered by category
SELECT 
    t.id,
    t.amount,
    t.transaction_date,
    t.description,
    c.name as category_name,
    a.name as account_name
FROM transactions t
JOIN categories c ON t.category_id = c.id
JOIN accounts a ON t.account_id = a.id
WHERE t.user_id = $1
    AND t.category_id = $2
    AND t.type = 'expense'
ORDER BY t.transaction_date DESC;

-- ============================================
-- CATEGORY LIMIT QUERIES
-- ============================================

-- Get category spending breakdown for current budget
SELECT 
    c.id,
    c.name as category,
    c.icon,
    cl.limit_amount,
    cl.spent_amount,
    ROUND((cl.spent_amount / NULLIF(cl.limit_amount, 0) * 100), 2) as percent_spent,
    cl.limit_amount - cl.spent_amount as remaining
FROM category_limits cl
JOIN categories c ON cl.category_id = c.id
WHERE cl.budget_id = $1
ORDER BY percent_spent DESC;

-- Get all category limits with progress for a budget
SELECT 
    cl.id,
    c.name,
    c.type,
    cl.limit_amount,
    COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as actual_spent,
    cl.limit_amount,
    ROUND((COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) / NULLIF(cl.limit_amount, 0) * 100), 2) as percent_spent
FROM category_limits cl
JOIN categories c ON cl.category_id = c.id
LEFT JOIN transactions t ON t.budget_id = cl.budget_id 
    AND t.category_id = cl.category_id
    AND DATE_TRUNC('month', t.transaction_date) = DATE_TRUNC('month', CURRENT_DATE)
WHERE cl.budget_id = $1
GROUP BY cl.id, c.name, c.type, cl.limit_amount;

-- ============================================
-- FINANCIAL GOALS QUERIES
-- ============================================

-- Calculate financial goal progress
SELECT 
    fg.id,
    fg.name,
    fg.target_amount,
    fg.current_amount,
    fg.monthly_contribution,
    fg.deadline,
    COALESCE(SUM(gc.amount), 0) as total_contributed,
    ROUND((COALESCE(SUM(gc.amount), 0) / NULLIF(fg.target_amount, 0) * 100), 2) as progress_percent,
    CASE 
        WHEN fg.deadline IS NOT NULL THEN 
            EXTRACT(DAY FROM (fg.deadline - CURRENT_DATE))
        ELSE NULL
    END as days_remaining
FROM financial_goals fg
LEFT JOIN goal_contributions gc ON gc.goal_id = fg.id
WHERE fg.user_id = $1
GROUP BY fg.id, fg.name, fg.target_amount, fg.current_amount, fg.monthly_contribution, fg.deadline
ORDER BY progress_percent DESC;

-- Get goal contributions history
SELECT 
    gc.id,
    gc.amount,
    gc.contribution_date,
    gc.notes,
    fg.name as goal_name
FROM goal_contributions gc
JOIN financial_goals fg ON gc.goal_id = fg.id
WHERE fg.user_id = $1
    AND gc.goal_id = $2
ORDER BY gc.contribution_date DESC;

-- ============================================
-- ANALYTICS QUERIES
-- ============================================

-- Get monthly spending trend (last 6 months)
SELECT 
    DATE_TRUNC('month', t.transaction_date) as month,
    SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END) as total_expenses,
    SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END) as total_income,
    SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE -t.amount END) as net
FROM transactions t
WHERE t.user_id = $1
    AND t.transaction_date >= CURRENT_DATE - INTERVAL '6 months'
GROUP BY DATE_TRUNC('month', t.transaction_date)
ORDER BY month DESC;

-- Get spending by category for a date range
SELECT 
    c.name as category,
    c.icon,
    SUM(t.amount) as total_spent,
    COUNT(t.id) as transaction_count,
    ROUND(AVG(t.amount), 2) as avg_transaction
FROM transactions t
JOIN categories c ON t.category_id = c.id
WHERE t.user_id = $1
    AND t.type = 'expense'
    AND t.transaction_date BETWEEN $2 AND $3
GROUP BY c.id, c.name, c.icon
ORDER BY total_spent DESC;

-- Get account balance summary
SELECT 
    a.id,
    a.name,
    a.type,
    a.balance as current_balance,
    COALESCE(SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END), 0) as total_income,
    COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as total_expenses
FROM accounts a
LEFT JOIN transactions t ON t.account_id = a.id
    AND DATE_TRUNC('month', t.transaction_date) = DATE_TRUNC('month', CURRENT_DATE)
WHERE a.user_id = $1
GROUP BY a.id, a.name, a.type, a.balance;

-- ============================================
-- DASHBOARD SUMMARY QUERIES
-- ============================================

-- Get dashboard summary statistics
SELECT 
    -- Total Balance (sum of all accounts)
    (SELECT COALESCE(SUM(balance), 0) FROM accounts WHERE user_id = $1) as total_balance,
    
    -- Current Month Expenses
    (SELECT COALESCE(SUM(amount), 0) FROM transactions 
     WHERE user_id = $1 AND type = 'expense' 
     AND DATE_TRUNC('month', transaction_date) = DATE_TRUNC('month', CURRENT_DATE)) as current_month_expenses,
    
    -- Current Month Income
    (SELECT COALESCE(SUM(amount), 0) FROM transactions 
     WHERE user_id = $1 AND type = 'income' 
     AND DATE_TRUNC('month', transaction_date) = DATE_TRUNC('month', CURRENT_DATE)) as current_month_income,
    
    -- Budget Spent This Month
    (SELECT COALESCE(SUM(spent_amount), 0) FROM category_limits cl
     JOIN budgets b ON cl.budget_id = b.id
     WHERE b.user_id = $1 
     AND CURRENT_DATE BETWEEN b.start_date AND b.end_date) as budget_spent,
    
    -- Active Goals Count
    (SELECT COUNT(*) FROM financial_goals 
     WHERE user_id = $1 AND deadline >= CURRENT_DATE OR deadline IS NULL) as active_goals;

-- ============================================
-- CATEGORY QUERIES
-- ============================================

-- Get all categories (system + user-created)
SELECT 
    id,
    name,
    type,
    icon,
    icon_color,
    is_system,
    user_id
FROM categories
WHERE (is_system = TRUE AND user_id IS NULL) 
    OR user_id = $1
ORDER BY is_system DESC, name ASC;

-- Get user's custom categories
SELECT 
    id,
    name,
    type,
    icon,
    icon_color
FROM categories
WHERE user_id = $1
    AND is_system = FALSE
ORDER BY name ASC;

