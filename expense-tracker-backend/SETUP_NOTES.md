# Setup Notes

## Files Created ✓

All core backend structure files have been created:

- ✓ `src/config.js` - Configuration management
- ✓ `src/models/db.js` - PostgreSQL connection pool
- ✓ `src/models/userModel.js` - User database operations
- ✓ `src/utils/firebaseAdmin.js` - Firebase Admin SDK initialization
- ✓ `src/middleware/authJwt.js` - JWT authentication middleware
- ✓ `src/middleware/errorHandler.js` - Global error handling
- ✓ `src/controllers/authController.js` - Authentication controllers
- ✓ `src/routes/authRoutes.js` - Authentication routes
- ✓ `src/index.js` - Express server entry point
- ✓ `.gitignore` - Git ignore rules
- ✓ `README.md` - Full documentation

## Next Steps

1. **Create `.env` file:**
   ```bash
   # Copy from .env.example (if it exists) or create manually
   # Add your database credentials, Firebase config, etc.
   ```

2. **Set up Firebase:**
   - Download `serviceAccountKey.json` from Firebase Console
   - Place it in the root directory OR use environment variables

3. **Set up database:**
   ```bash
   # Create database
   createdb expense_tracker
   
   # Run migrations (in order)
   psql -d expense_tracker -f database/schema.sql
   psql -d expense_tracker -f database/indexes.sql
   psql -d expense_tracker -f database/rls_policies.sql
   psql -d expense_tracker -f database/seed_data.sql
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

5. **Test the API:**
   - Health check: `GET http://localhost:5000/health`
   - Auth endpoints: `GET /api/auth/me` (requires Firebase token)

## Important Notes

- The `.env.example` file is protected by gitignore. Create it manually with your values.
- Firebase Admin SDK can use either `serviceAccountKey.json` file OR environment variables.
- All authentication routes require a valid Firebase ID token in the `Authorization: Bearer <token>` header.
- RLS (Row-Level Security) is automatically set by the `verifyToken` middleware.
