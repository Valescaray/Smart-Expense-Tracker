<!-- 91f298fb-084b-4e77-b336-12a85aea756f f08715b5-53a3-4348-b351-0289e029e543 -->
# Complete Smart Expense Tracker - Full Stack Implementation

## Phase 1: Backend API Setup

### 1.1 Initialize Node.js/Express Backend

Create a new `backend` directory alongside `expense-tracker` with:

- Express server setup with CORS for React frontend
- Environment configuration (.env for DB credentials, JWT secrets, Firebase config)
- Project structure: `/routes`, `/controllers`, `/middleware`, `/models`, `/utils`
- Install dependencies: `express`, `pg` (PostgreSQL client), `dotenv`, `cors`, `firebase-admin`, `jsonwebtoken`

### 1.2 Database Connection

- Create PostgreSQL connection pool in `backend/config/database.js`
- Implement connection testing and error handling
- Set up environment variables: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`

### 1.3 Authentication Middleware

Create `backend/middleware/auth.js`:

- Verify Firebase JWT tokens from Authorization header
- Extract `firebase_uid` from token claims
- Set PostgreSQL session variable: `SET LOCAL "request.jwt.claims" = '{"sub": "firebase_uid"}'`
- Attach user ID to `req.user` for downstream use
- Handle token expiration and invalid tokens

### 1.4 Database Schema Setup

Execute SQL files in order:

1. `database/schema.sql` - create all tables
2. `database/indexes.sql` - add performance indexes
3. `database/rls_policies.sql` - enable row-level security
4. `database/seed_data.sql` - insert default categories

Verify RLS policies work correctly with session variables.

## Phase 2: Core API Routes Implementation

### 2.1 User Management Routes (`/api/users`)

- `POST /api/users/register` - Create user record on first login (from Firebase UID)
- `GET /api/users/me` - Get current user profile
- `PATCH /api/users/me` - Update user profile (display_name, currency)
- Reference: `database/schema.sql` lines 8-17 (users table)

### 2.2 Accounts Routes (`/api/accounts`)

- `GET /api/accounts` - List all accounts for current user with balances
- `POST /api/accounts` - Create new account (Debit Card, Bank, Cash, Mobile)
- `PATCH /api/accounts/:id` - Update account details
- `DELETE /api/accounts/:id` - Delete account
- Reference: `database/schema.sql` lines 32-42 (accounts table)

### 2.3 Categories Routes (`/api/categories`)

- `GET /api/categories` - Get system + user custom categories (filtered by type: expense/income)
- `POST /api/categories` - Create custom category
- `PATCH /api/categories/:id` - Update user's custom category
- `DELETE /api/categories/:id` - Delete user's custom category
- Reference: `database/schema.sql` lines 19-30 (categories table)
- Reference: `database/seed_data.sql` (default categories)

### 2.4 Budgets Routes (`/api/budgets`)

Implement all budget CRUD operations:

- `GET /api/budgets` - List all budgets with spending summary
- `GET /api/budgets/current` - Get active budget for current month
- `POST /api/budgets` - Create new budget with category limits
- `PATCH /api/budgets/:id` - Update budget
- `DELETE /api/budgets/:id` - Delete budget
- Reference: `database/example_queries.sql` lines 9-36 (budget queries)
- Reference: `database/schema.sql` lines 44-54 (budgets table)

### 2.5 Category Limits Routes (`/api/budgets/:id/category-limits`)

- `GET /api/budgets/:id/category-limits` - Get all category limits for a budget
- `POST /api/budgets/:id/category-limits` - Add category limit
- `PATCH /api/category-limits/:id` - Update limit amount
- `DELETE /api/category-limits/:id` - Remove category limit
- Reference: `database/schema.sql` lines 56-66 (category_limits table)
- Reference: `database/example_queries.sql` lines 98-111 (category spending queries)

### 2.6 Transactions Routes (`/api/transactions`)

Core expense/income tracking:

- `GET /api/transactions` - List transactions with filters (date range, category, type, account)
- `GET /api/transactions/recent` - Get last 10 transactions
- `GET /api/transactions/summary` - Get balance, expense, income, savings summary
- `POST /api/transactions` - Create new transaction (update account balance, budget spent_amount)
- `PATCH /api/transactions/:id` - Edit transaction
- `DELETE /api/transactions/:id` - Delete transaction (rollback balance updates)
- Reference: `database/example_queries.sql` lines 42-92 (transaction queries)
- Reference: `database/schema.sql` lines 68-82 (transactions table)

### 2.7 Financial Goals Routes (`/api/goals`)

- `GET /api/goals` - List all financial goals with progress
- `POST /api/goals` - Create new goal
- `PATCH /api/goals/:id` - Update goal details
- `DELETE /api/goals/:id` - Delete goal
- `POST /api/goals/:id/contribute` - Add contribution to goal
- Reference: `database/schema.sql` lines 84-107 (financial_goals, goal_contributions)

### 2.8 Analytics Routes (`/api/analytics`)

- `GET /api/analytics/spending-by-category` - Category breakdown for date range
- `GET /api/analytics/spending-by-account` - Account usage with savings balance
- `GET /api/analytics/monthly-trends` - Income/expense/savings trends over months
- `GET /api/analytics/top-categories` - Top 5 expense categories
- `GET /api/analytics/budget-performance` - Budget vs actual spending
- Reference: `database/example_queries.sql` lines 113-176 (analytics queries)

## Phase 3: Frontend Integration

### 3.1 API Client Setup

Create `expense-tracker/src/api/client.js`:

- Axios instance with base URL from environment variable
- Interceptor to attach Firebase JWT token to all requests
- Error handling and token refresh logic
- Request/response logging for debugging

### 3.2 Replace Mock Data in Dashboard

Update `expense-tracker/src/components/Dashboard/BudgetSummary.jsx`:

- Fetch summary data from `GET /api/transactions/summary`
- Display real balance, expense, savings, income with percentage changes
- Add loading states and error handling

Update `expense-tracker/src/components/Dashboard/Transactions.jsx`:

- Replace hardcoded transactions array with API call to `GET /api/transactions/recent`
- Implement search/filter functionality calling `GET /api/transactions?search=...`

Update `expense-tracker/src/components/Dashboard/MonthlyBudgets.jsx`:

- Fetch budgets from `GET /api/budgets/current`
- Display actual spent amounts and percentages

Update `expense-tracker/src/components/Dashboard/TopCategories.jsx`:

- Fetch from `GET /api/analytics/top-categories`

### 3.3 Budget Management Pages

Update `expense-tracker/src/components/Budgets/AddBudget.jsx`:

- Connect to `POST /api/budgets` endpoint
- Add category limits selection interface
- Validate inputs and handle errors

Update `expense-tracker/src/pages/BudgetPage.jsx`:

- List budgets from `GET /api/budgets`
- Add edit/delete functionality

Update `expense-tracker/src/components/Budgets/CategoryLimit.jsx`:

- Manage category limits via `/api/budgets/:id/category-limits`
- Show progress bars for each category limit

### 3.4 Transaction Management

Update `expense-tracker/src/pages/Expense.jsx`:

- Create transaction form calling `POST /api/transactions`
- Fetch categories and accounts for dropdowns
- Date/time picker integration

Add transaction editing functionality:

- Modal/dialog for editing existing transactions
- Call `PATCH /api/transactions/:id`

### 3.5 Financial Goals

Update `expense-tracker/src/components/Budgets/FinancialGoal.jsx`:

- Replace mock data with `GET /api/goals`
- Implement add goal calling `POST /api/goals`
- Add contribution functionality calling `POST /api/goals/:id/contribute`
- Update progress circles with real percentages

### 3.6 Analytics Dashboard

Update `expense-tracker/src/components/Analytics/SpendingCharts.jsx`:

- Fetch data from `GET /api/analytics/spending-by-account`
- Populate Recharts with real data

Update other analytics components:

- `Expenses.jsx` → `GET /api/analytics/spending-by-category`
- `Income.jsx` → `GET /api/analytics/monthly-trends?type=income`

### 3.7 Settings & Profile

Update `expense-tracker/src/pages/Settings.jsx`:

- Fetch user data from `GET /api/users/me`
- Update profile via `PATCH /api/users/me`
- Manage accounts via `/api/accounts` endpoints
- Implement account deletion warning

## Phase 4: Advanced Features

### 4.1 AI Chatbot Integration

Update `expense-tracker/src/pages/Chatbot.jsx`:

- Integrate OpenAI API or Google Gemini API
- Create backend route `POST /api/chatbot/query` that:
  - Receives user query
  - Fetches relevant user data (transactions, budgets, goals)
  - Constructs context for LLM
  - Returns AI-generated financial advice
- Implement natural language commands:
  - "Show spending this month" → Query transactions API
  - "Create budget for groceries" → Call budget creation
  - "What's my biggest expense?" → Query analytics
- Add conversation history storage in session

### 4.2 Data Export/Import

Create `backend/routes/export.js`:

- `GET /api/export/transactions?format=csv|json|excel` - Export transaction history
- `GET /api/export/budgets` - Export all budgets
- `POST /api/import/transactions` - Import transactions from CSV/Excel
  - Parse file, validate data
  - Bulk insert with error reporting

Add UI in Settings:

- Export buttons with format selection
- Import file upload with preview and validation

### 4.3 Notifications System

Create notification routes `backend/routes/notifications.js`:

- `GET /api/notifications` - List all notifications
- `POST /api/notifications/mark-read/:id` - Mark as read

Implement notification triggers:

- Budget threshold alerts (80%, 90%, 100% spent)
- Goal milestone achievements (25%, 50%, 75%, 100%)
- Low account balance warnings
- Monthly spending summary emails (optional with nodemailer)

Add notifications table to database:

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  type VARCHAR(50),
  title VARCHAR(255),
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Create frontend notification bell component:

- Real-time updates (polling or WebSockets)
- Dropdown with recent notifications
- Click to view details

### 4.4 Recurring Transactions

Extend transactions table:

```sql
ALTER TABLE transactions ADD COLUMN is_recurring BOOLEAN DEFAULT FALSE;
ALTER TABLE transactions ADD COLUMN recurrence_pattern VARCHAR(50); -- 'daily', 'weekly', 'monthly'
ALTER TABLE transactions ADD COLUMN recurrence_end_date DATE;
```

Create cron job in backend:

- `backend/jobs/recurring-transactions.js`
- Daily check for recurring transactions due
- Auto-create new transaction instances
- Send notifications for created transactions

Add UI to mark transaction as recurring and set pattern.

### 4.5 Budget Templates & Recommendations

Create `POST /api/budgets/from-template` endpoint:

- Predefined templates: Student, Family, Single Professional
- AI-powered budget recommendations based on spending history

Implement in frontend:

- Template selection UI on budget creation
- "Analyze my spending" button that suggests optimal budget allocation

### 4.6 Spending Insights & Reports

Create `GET /api/reports/monthly-summary` endpoint:

- Generate comprehensive monthly report with:
  - Total income vs expenses
  - Category breakdown with comparisons to previous month
  - Savings rate
  - Budget adherence score
  - Spending patterns (top merchants, time of day analysis)

Add Reports page in frontend with:

- Date range selector
- Downloadable PDF reports
- Visual charts and insights

## Phase 5: Production Deployment

### 5.1 Backend Deployment (Railway/Render)

**Railway Setup:**

1. Create Railway account and new project
2. Add PostgreSQL database service (Railway provides managed Postgres)
3. Deploy backend:

   - Connect GitHub repo or use Railway CLI
   - Set environment variables: `DATABASE_URL`, `JWT_SECRET`, `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY`, `NODE_ENV=production`
   - Railway auto-detects Node.js and runs `npm start`

4. Note public backend URL (e.g., `https://your-app.railway.app`)

**Database Migration:**

- Run SQL files via Railway's PostgreSQL console or psql CLI
- Execute in order: schema.sql → indexes.sql → rls_policies.sql → seed_data.sql

**Alternative: Render**

- Create new Web Service on Render
- Link GitHub repo, set build command: `cd backend && npm install`
- Set start command: `npm start`
- Add environment variables
- Create separate PostgreSQL database on Render or use external provider

### 5.2 Frontend Deployment (Vercel)

1. Create Vercel account and import GitHub repo
2. Set root directory to `expense-tracker`
3. Set environment variables:

   - `VITE_API_BASE_URL=https://your-backend.railway.app`
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, etc.

4. Build settings: Framework Preset = Vite, Build Command = `npm run build`
5. Deploy and test

### 5.3 Security Hardening

- Enable HTTPS only (Vercel/Railway provide this)
- Set secure CORS origins (restrict to Vercel domain)
- Implement rate limiting on API (express-rate-limit middleware)
- Add Helmet.js for security headers
- Enable CSP (Content Security Policy)
- Store secrets in secure vaults (Railway/Vercel encrypted env vars)
- Regular dependency updates (`npm audit fix`)

### 5.4 Monitoring & Logging

- Add logging middleware (winston or pino) in backend
- Set up error tracking (Sentry free tier)
- Monitor database performance (pg-boss for job queue monitoring)
- Set up uptime monitoring (UptimeRobot or Better Uptime)
- Create health check endpoint `GET /api/health`

### 5.5 Performance Optimization

Backend:

- Implement Redis caching for frequently accessed data (budgets, categories)
- Add database query optimization (analyze slow queries)
- Enable gzip compression
- Implement connection pooling (already in pg)

Frontend:

- Code splitting with React.lazy()
- Image optimization (use WebP format)
- Enable Vite build optimizations
- Add service worker for offline support (optional)

### 5.6 Documentation

Create comprehensive docs:

- `backend/README.md` - API documentation with all endpoints, request/response examples
- `backend/API.md` - OpenAPI/Swagger documentation
- Update `expense-tracker/README.md` - Setup instructions, environment variables, deployment guide
- Create `DEPLOYMENT.md` - Step-by-step deployment guide
- Add inline code comments for complex logic

## Phase 6: Testing & Quality Assurance

### 6.1 Backend Testing

- Set up Jest + Supertest for API testing
- Write unit tests for controllers and middleware
- Integration tests for database operations
- Test RLS policies with different users
- Test authentication flow end-to-end

### 6.2 Frontend Testing

- Set up React Testing Library
- Component unit tests
- Integration tests for API calls (mock axios)
- E2E tests with Playwright or Cypress

### 6.3 Manual Testing Checklist

- User registration and authentication flow
- Create budget with category limits
- Add transactions and verify account balance updates
- Test budget spending calculations
- Verify RLS (user can only see their own data)
- Test all CRUD operations
- Verify analytics calculations
- Test export/import functionality
- Chatbot query handling
- Notification triggers
- Mobile responsiveness

## Environment Variables Summary

**Backend (.env):**

```
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://user:password@host:port/dbname
JWT_SECRET=your-secret-key
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@...
CORS_ORIGIN=https://your-frontend.vercel.app
OPENAI_API_KEY=sk-... (for chatbot)
```

**Frontend (.env):**

```
VITE_API_BASE_URL=https://your-backend.railway.app
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## File Structure

```
backend/
├── config/
│   ├── database.js (PostgreSQL pool)
│   └── firebase.js (Firebase Admin SDK)
├── controllers/
│   ├── users.controller.js
│   ├── accounts.controller.js
│   ├── categories.controller.js
│   ├── budgets.controller.js
│   ├── transactions.controller.js
│   ├── goals.controller.js
│   ├── analytics.controller.js
│   ├── chatbot.controller.js
│   └── notifications.controller.js
├── middleware/
│   ├── auth.js (JWT verification)
│   ├── errorHandler.js
│   └── rateLimit.js
├── routes/
│   ├── users.routes.js
│   ├── accounts.routes.js
│   ├── categories.routes.js
│   ├── budgets.routes.js
│   ├── transactions.routes.js
│   ├── goals.routes.js
│   ├── analytics.routes.js
│   ├── chatbot.routes.js
│   └── notifications.routes.js
├── jobs/
│   └── recurring-transactions.js
├── utils/
│   ├── logger.js
│   └── helpers.js
├── .env
├── .gitignore
├── package.json
└── server.js (entry point)
```

### To-dos

- [ ] Initialize Node.js/Express backend with project structure, dependencies, and environment configuration
- [ ] Set up PostgreSQL connection pool and execute schema files (schema, indexes, RLS, seed data)
- [ ] Create Firebase JWT verification middleware with PostgreSQL session variable setting for RLS
- [ ] Implement user management API routes (register, get profile, update profile)
- [ ] Implement accounts CRUD API routes with balance tracking
- [ ] Implement categories API routes (system + custom categories)
- [ ] Implement budgets and category limits API routes with spending calculations
- [ ] Implement transactions API routes with balance updates and filtering
- [ ] Implement financial goals and contributions API routes
- [ ] Implement analytics API routes for spending insights and trends
- [ ] Create Axios API client with Firebase JWT interceptor in frontend
- [ ] Replace mock data in Dashboard components with API calls (BudgetSummary, Transactions, MonthlyBudgets, TopCategories)
- [ ] Connect budget management pages to API (AddBudget, BudgetPage, CategoryLimit)
- [ ] Implement transaction creation, editing, and deletion with API integration
- [ ] Connect FinancialGoal component to API with real data and contribution functionality
- [ ] Update analytics charts and components with real data from API
- [ ] Connect Settings pages to user and accounts API endpoints
- [ ] Integrate OpenAI/Gemini API for AI chatbot with financial data context
- [ ] Implement data export (CSV/JSON/Excel) and import functionality with UI
- [ ] Create notifications system with database table, triggers, and frontend bell component
- [ ] Add recurring transactions feature with cron job and database schema updates
- [ ] Create budget templates and AI-powered recommendations
- [ ] Build monthly reports page with comprehensive insights and PDF export
- [ ] Deploy backend to Railway/Render with PostgreSQL database and environment configuration
- [ ] Deploy frontend to Vercel with environment variables
- [ ] Implement security measures (CORS, rate limiting, Helmet.js, CSP)
- [ ] Set up logging, error tracking (Sentry), and uptime monitoring
- [ ] Add Redis caching, code splitting, and performance optimizations
- [ ] Write comprehensive API documentation and deployment guides
- [ ] Write unit, integration, and E2E tests for backend and frontend
- [ ] Perform manual testing of all features and fix bugs