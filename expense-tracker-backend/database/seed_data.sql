-- Seed Data for Smart Expense Tracker
-- Version: 1.0.0
-- Description: System default categories based on application mock data

-- Insert system default expense categories
-- These categories will have user_id = NULL and is_system = TRUE

INSERT INTO categories (name, type, icon, icon_color, is_system) VALUES
-- Expense Categories (matching app categories)
('Groceries', 'expense', 'pizza-slice-svgrepo-com', 'purple', TRUE),
('Rent', 'expense', 'key-svgrepo-com', 'blue', TRUE),
('Transport', 'expense', 'car-icon', 'gray', TRUE),
('Utilities', 'expense', 'bolt-icon', 'yellow', TRUE),
('Entertainment', 'expense', 'entertainment-icon', 'pink', TRUE),
('Products', 'expense', 'shopping-bag-icon', 'blue', TRUE),
('Home', 'expense', 'home-icon', 'green', TRUE),
('Medicine', 'expense', 'heart-pulse-svgrepo-com', 'red', TRUE),
('Hairdresser''s', 'expense', 'scissors-icon', 'amber', TRUE),
('Learning', 'expense', 'book-icon', 'blue', TRUE),
('Subscription', 'expense', 'tv-icon', 'blue', TRUE),
('Cryptocurrency', 'expense', 'bitcoin-icon', 'green', TRUE),
('Toys for children', 'expense', 'toy-icon', 'red', TRUE),
('Trips', 'expense', 'travel-icon', 'blue', TRUE),
('Books', 'expense', 'book-icon', 'orange', TRUE),
('Hotels', 'expense', 'hotel-icon', 'blue', TRUE),
('Movies', 'expense', 'movie-icon', 'yellow', TRUE),
('Delivery', 'expense', 'truck-icon', 'red', TRUE),

-- Income Categories
('Salary', 'income', 'money-icon', 'green', TRUE),
('Freelance', 'income', 'laptop-icon', 'blue', TRUE),
('Investment', 'income', 'chart-icon', 'green', TRUE),
('Business', 'income', 'briefcase-icon', 'purple', TRUE),
('Gift', 'income', 'gift-icon', 'pink', TRUE),
('Other Income', 'income', 'plus-icon', 'gray', TRUE)

ON CONFLICT DO NOTHING;

-- Add comments for documentation
COMMENT ON TABLE categories IS 'Seed data includes system default categories that all users can access. Users can create their own categories which will have a user_id set.';

