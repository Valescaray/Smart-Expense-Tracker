const admin = require("firebase-admin");
const config = require("../config");

// Initialize Firebase Admin SDK
// Option 1: Using service account key file (if available)
let credential;
try {
  const serviceAccount = require("../../serviceAccountKey.json");
  credential = admin.credential.cert(serviceAccount);
} catch (error) {
  // Option 2: Using environment variables (recommended for production)
  if (
    config.firebase.projectId &&
    config.firebase.privateKey &&
    config.firebase.clientEmail
  ) {
    credential = admin.credential.cert({
      projectId: config.firebase.projectId,
      privateKey: config.firebase.privateKey,
      clientEmail: config.firebase.clientEmail,
    });
  } else {
    console.warn(
      "⚠️  Firebase Admin SDK not configured. Please set up serviceAccountKey.json or environment variables."
    );
  }
}

if (credential) {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: credential,
    });
    console.log("✓ Firebase Admin SDK initialized");
  }
}

/**
 * Verify Firebase ID token
 * @param {string} idToken - Firebase ID token from client
 * @returns {Object} Decoded token with user information
 * @throws {Error} If token is invalid or expired
 */
const verifyIdToken = async (idToken) => {
  try {
    if (!admin.apps.length) {
      throw new Error("Firebase Admin SDK not initialized");
    }

    const decodedToken = await admin.auth().verifyIdToken(idToken);
    console.log("decoded:", decodedToken);
    return decodedToken;
  } catch (error) {
    console.error("Error verifying Firebase token:", error.message);

    // Provide more specific error messages
    if (error.code === "auth/id-token-expired") {
      throw new Error("Token has expired. Please login again.");
    } else if (error.code === "auth/argument-error") {
      throw new Error("Invalid token format");
    } else {
      throw new Error("Invalid or expired token");
    }
  }
};

/**
 * Get user by Firebase UID
 * @param {string} uid - Firebase UID
 * @returns {Object} User record from Firebase Auth
 */
const getUserByUid = async (uid) => {
  try {
    if (!admin.apps.length) {
      throw new Error("Firebase Admin SDK not initialized");
    }

    const userRecord = await admin.auth().getUser(uid);
    return userRecord;
  } catch (error) {
    console.error("Error getting user by UID:", error.message);
    throw error;
  }
};

module.exports = {
  admin,
  verifyIdToken,
  getUserByUid,
};
