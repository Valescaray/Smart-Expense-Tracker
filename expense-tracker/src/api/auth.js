import { 
  GoogleAuthProvider, 
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from "firebase/auth";
import { auth } from "./firebaseConfig";

const googleProvider = new GoogleAuthProvider();

/**
 * Sign in with Google popup
 */
export const signInWithGoogle = async () => {
  try {
    console.log("Attempting Google popup...");
    const result = await signInWithPopup(auth, googleProvider);
    console.log("Popup result:", result);
    const user = result.user;
    console.log("User signed in:", user);
    return user;
  } catch (error) {
    console.error("Google Sign-In Error:", error.code, error.message);
    throw error;
  }
};

/**
 * Sign in with email and password
 */
export const signInWithEmail = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    console.log("User signed in with email:", result.user);
    return result.user;
  } catch (error) {
    console.error("Email Sign-In Error:", error.code, error.message);
    
    // Provide user-friendly error messages
    let errorMessage = "Failed to sign in";
    switch (error.code) {
      case "auth/invalid-credential":
        errorMessage = "Invalid email or password combination";
        break;
      case "auth/user-not-found":
        errorMessage = "No account found with this email";
        break;
      case "auth/wrong-password":
        errorMessage = "Incorrect password";
        break;
      case "auth/invalid-email":
        errorMessage = "Invalid email address";
        break;
      case "auth/user-disabled":
        errorMessage = "This account has been disabled";
        break;
      case "auth/too-many-requests":
        errorMessage = "Too many failed attempts. Please try again later";
        break;
      default:
        errorMessage = error.message;
    }
    
    throw new Error(errorMessage);
  }
};

/**
 * Sign up with email and password
 */
export const signUpWithEmail = async (email, password, displayName = null) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // Update display name if provided
    if (displayName) {
      await updateProfile(user, { displayName });
    }
    
    console.log("User signed up:", user);
    return user;
  } catch (error) {
    console.error("Email Sign-Up Error:", error.code, error.message);
    
    // Provide user-friendly error messages
    let errorMessage = "Failed to create account";
    switch (error.code) {
      case "auth/email-already-in-use":
        errorMessage = "An account with this email already exists";
        break;
      case "auth/invalid-email":
        errorMessage = "Invalid email address";
        break;
      case "auth/weak-password":
        errorMessage = "Password is too weak. Please use at least 6 characters";
        break;
      case "auth/operation-not-allowed":
        errorMessage = "Email/password accounts are not enabled";
        break;
      default:
        errorMessage = error.message;
    }
    
    throw new Error(errorMessage);
  }
};

/**
 * Sign out current user
 */
export const logout = async () => {
  try {
    await signOut(auth);
    console.log("User signed out");
  } catch (error) {
    console.error("Sign-Out Error:", error.code, error.message);
    throw error;
  }
};

/**
 * Send password reset email
 */
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    console.log("Password reset email sent to:", email);
  } catch (error) {
    console.error("Password Reset Error:", error.code, error.message);
    
    let errorMessage = "Failed to send reset email";
    switch (error.code) {
      case "auth/user-not-found":
        errorMessage = "No account found with this email";
        break;
      case "auth/invalid-email":
        errorMessage = "Invalid email address";
        break;
      default:
        errorMessage = error.message;
    }
    
    throw new Error(errorMessage);
  }
};

/**
 * Upload profile image to Firebase Storage
 * @param {File} file - Image file to upload
 * @param {string} userId - User ID for unique filename
 * @returns {Promise<string>} - Download URL of uploaded image
 */
export const uploadProfileImage = async (file, userId) => {
  try {
    const { storage } = await import("./firebaseConfig");
    const { ref, uploadBytes, getDownloadURL } = await import("firebase/storage");
    
    // Validate file type
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
    if (!validTypes.includes(file.type)) {
      throw new Error("Invalid file type. Please upload a JPG, PNG, GIF, or WebP image.");
    }
    
    // Validate file size (max 2MB)
    const maxSize = 2 * 1024 * 1024; // 2MB in bytes
    if (file.size > maxSize) {
      throw new Error("File size too large. Maximum size is 2MB.");
    }
    
    // Create unique filename
    const timestamp = Date.now();
    const fileExtension = file.name.split('.').pop();
    const filename = `profile_images/${userId}_${timestamp}.${fileExtension}`;
    
    // Create storage reference
    const storageRef = ref(storage, filename);
    
    // Upload file
    console.log("Uploading image to Firebase Storage...");
    await uploadBytes(storageRef, file);
    
    // Get download URL
    const downloadURL = await getDownloadURL(storageRef);
    console.log("Image uploaded successfully:", downloadURL);
    
    return downloadURL;
  } catch (error) {
    console.error("Profile image upload error:", error);
    throw new Error(error.message || "Failed to upload profile image");
  }
};
