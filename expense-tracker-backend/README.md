# Expense Tracker Backend API

Express.js backend API for the Smart Expense Tracker application with PostgreSQL and Firebase Authentication.

## Project Structure

```
expense-tracker-backend/
├─ src/
│  ├─ controllers/     # Request handlers
│  ├─ routes/          # API route definitions
│  ├─ middleware/      # Authentication, error handling
│  ├─ models/          # Database models and queries
│  ├─ utils/           # Firebase Admin, helpers
│  ├─ index.js         # Server entry point
│  └─ config.js        # Configuration management
├─ database/           # SQL schema files
├─ .env.example        # Environment variables template
└─ package.json
```

## Prerequisites

- Node.js 16+ 
- PostgreSQL 12+
- Firebase project with Authentication enabled

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your actual values.

3. **Set up Firebase Admin SDK:**
   
   **Option A: Using service account key file (recommended for development)**
   - Go to Firebase Console > Project Settings > Service Accounts
   - Click "Generate New Private Key"
   - Save the JSON file as `serviceAccountKey.json` in the root directory
   
   **Option B: Using environment variables (recommended for production)**
   - Copy the values from the service account JSON to `.env`:
     - `project_id` → `FIREBASE_PROJECT_ID`
     - `private_key` → `FIREBASE_PRIVATE_KEY`
     - `client_email` → `FIREBASE_CLIENT_EMAIL`

4. **Set up PostgreSQL database:**
   ```bash
   # Create database
   createdb expense_tracker
   
   # Run schema files (in order)
   psql -d expense_tracker -f database/schema.sql
   psql -d expense_tracker -f database/indexes.sql
   psql -d expense_tracker -f database/rls_policies.sql
   psql -d expense_tracker -f database/seed_data.sql
   ```

## Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000` (or the PORT specified in `.env`).

## API Endpoints

### Authentication Routes

- `GET /api/auth/me` - Get current user profile (requires auth)
- `PATCH /api/auth/me` - Update user profile (requires auth)
- `POST /api/auth/register` - Register new user (optional)

### Health Check

- `GET /health` - Server health status

## Authentication

The API uses Firebase Authentication. Clients must:

1. Authenticate with Firebase on the frontend
2. Get the Firebase ID token
3. Include it in requests: `Authorization: Bearer <token>`

The `verifyToken` middleware automatically:
- Verifies the Firebase token
- Creates user in database if first login
- Attaches user to `req.user`
- Sets PostgreSQL RLS context

## Row-Level Security (RLS)

The database uses PostgreSQL Row-Level Security to ensure users can only access their own data. The `authJwt.js` middleware sets the required session variables for RLS policies to work.

## Error Handling

All errors are handled by the global error handler middleware. Errors include:
- PostgreSQL error codes (duplicate keys, foreign keys, etc.)
- Authentication errors (invalid/expired tokens)
- Validation errors
- Custom application errors

## Environment Variables

See `.env.example` for all required environment variables.

## Development

### Project Dependencies

- **express** - Web framework
- **pg** - PostgreSQL client
- **firebase-admin** - Firebase Admin SDK
- **jsonwebtoken** - JWT utilities (if needed)
- **cors** - CORS middleware
- **dotenv** - Environment variable management

### Development Dependencies

- **nodemon** - Auto-reload during development

## Next Steps

After completing Phase 1 (authentication), you'll add:
- Accounts management routes
- Categories routes
- Budgets and category limits routes
- Transactions routes
- Financial goals routes
- Analytics routes

See the main project plan for details.
