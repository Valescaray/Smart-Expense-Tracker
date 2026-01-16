const { verifyIdToken } = require("../utils/firebaseAdmin");
const userModel = require("../models/userModel");
const db = require("../models/db");

/**
 * Middleware: Verify Firebase JWT, load user, enable RLS, and attach user to request
 */
const verifyToken = async (req, res, next) => {
  try {
    // -------------------------
    // 1. Extract Bearer Token
    // -------------------------
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "No token provided",
        message: "Please provide an Authorization header with a Bearer token",
      });
    }

    const token = authHeader.split("Bearer ")[1];

    if (!token) {
      return res.status(401).json({
        error: "Invalid token format",
        message: "Token must be in format: Bearer <token>",
      });
    }

    // -------------------------
    // 2. Verify Firebase JWT
    // -------------------------
    let decodedToken;
    try {
      decodedToken = await verifyIdToken(token);
    } catch (error) {
      return res.status(401).json({
        error: "Invalid or expired token",
        message: "Your token could not be verified. Please login again.",
      });
    }

    const firebase_uid = decodedToken.uid;
    const email = decodedToken.email;

    if (!firebase_uid) {
      return res.status(400).json({
        error: "Invalid token claims",
        message: "Token missing required UID field",
      });
    }

    // -------------------------
    // 3. Load user from DB (or auto-register)
    // -------------------------
    let user = await userModel.findByFirebaseUid(firebase_uid);

    // Auto-create user if not found (optional)
    if (!user) {
      user = await userModel.create(
        firebase_uid,
        email,
        decodedToken.name || null,
        "NGN"
      );
    }

    // -------------------------
    // 4. Enable PostgreSQL RLS
    // -------------------------
    // await db.query(`SET LOCAL "request.jwt.claims" = $1`, [
    //   JSON.stringify({ sub: firebase_uid }),
    // ]);
    await db.query(
      `SET LOCAL "request.jwt.claims" = '${JSON.stringify({
        sub: firebase_uid,
      })}'`
    );

    // -------------------------
    // 5. Attach user to request
    // -------------------------
    req.user = user;
    req.firebase_uid = firebase_uid;

    return next();
  } catch (err) {
    console.error("verifyToken middleware error:", err);
    return res.status(500).json({
      error: "Server error",
      message: "Authentication middleware failed",
    });
  }
};

/**
 * Middleware to set PostgreSQL RLS (Row Level Security) context
 * This sets the session variable that RLS policies use to filter data
 * Must be used after verifyToken middleware
 */
const setRLSContext = async (req, res, next) => {
  if (!req.firebaseUid) {
    return res.status(401).json({
      error: "User not authenticated",
      message: "Please authenticate before accessing this resource",
    });
  }

  try {
    // Set the session variable for RLS policies
    // The auth.uid() function in PostgreSQL will read this value
    await db.query('SET LOCAL "request.jwt.claims" = $1', [
      JSON.stringify({ sub: req.firebaseUid }),
    ]);

    next();
  } catch (error) {
    console.error("Error setting RLS context:", error.message);
    return res.status(500).json({
      error: "Database context error",
      message: "Failed to set user context for database queries",
    });
  }
};

/**
 * Combined middleware: Verify token AND set RLS context
 * Use this for routes that require authentication and RLS
 */
const authenticate = [verifyToken];

module.exports = { 
  verifyToken,
  setRLSContext,
  authenticate 
};

// const { verifyIdToken } = require('../utils/firebaseAdmin');
// const userModel = require('../models/userModel');
// const db = require('../models/db');

// /**
//  * Middleware to verify Firebase JWT token and attach user to request
//  * Extracts token from Authorization header, verifies it, and loads user from database
//  */
// const verifyToken = async (req, res, next) => {
//   try {
//     // Extract token from Authorization header
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return res.status(401).json({
//         error: 'No token provided',
//         message: 'Please provide a valid authentication token'
//       });
//     }

//     const token = authHeader.split('Bearer ')[1];

//     if (!token) {
//       return res.status(401).json({
//         error: 'Invalid token format',
//         message: 'Token must be provided in format: Bearer <token>'
//       });
//     }

//     // Verify Firebase token
//     const decodedToken = await verifyIdToken(token);
//     const firebaseUid = decodedToken.uid;

//     // Find or create user in database
//     let user = await userModel.findByFirebaseUid(firebaseUid);

//     if (!user) {
//       // Auto-register user on first API call
//       user = await userModel.create(
//         firebaseUid,
//         decodedToken.email || '',
//         decodedToken.name || null
//       );
//       console.log(`✓ New user registered: ${user.email}`);
//     }

//     // Attach user information to request object
//     req.user = user;
//     req.firebaseUid = firebaseUid;
//     req.firebaseToken = decodedToken;

//     next();
//   } catch (error) {
//     console.error('Token verification error:', error.message);

//     if (error.message.includes('expired')) {
//       return res.status(401).json({
//         error: 'Token expired',
//         message: 'Your session has expired. Please login again.'
//       });
//     }

//     return res.status(403).json({
//       error: 'Failed to authenticate token',
//       message: error.message || 'Invalid or expired token'
//     });
//   }
// };

/**
 * Middleware to set PostgreSQL RLS (Row Level Security) context
 * This sets the session variable that RLS policies use to filter data
 * Must be used after verifyToken middleware
 */
// const setRLSContext = async (req, res, next) => {
//   if (!req.firebaseUid) {
//     return res.status(401).json({
//       error: "User not authenticated",
//       message: "Please authenticate before accessing this resource",
//     });
//   }

//   try {
// Set the session variable for RLS policies
// The auth.uid() function in PostgreSQL will read this value
//     await db.query('SET LOCAL "request.jwt.claims" = $1', [
//       JSON.stringify({ sub: req.firebaseUid }),
//     ]);

//     next();
//   } catch (error) {
//     console.error("Error setting RLS context:", error.message);
//     return res.status(500).json({
//       error: "Database context error",
//       message: "Failed to set user context for database queries",
//     });
//   }
// };

/**
 * Combined middleware: Verify token AND set RLS context
 * Use this for routes that require authentication and RLS
 */
// const authenticate = [verifyToken, setRLSContext];

// module.exports = {
//   verifyToken,
//   setRLSContext,
//   authenticate,
// };
