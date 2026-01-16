/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../api/firebaseConfig";
import { authAPI } from "../api/services";
import { onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user data from backend
  const fetchUserFromBackend = async () => {
    try {
      setError(null);
      const response = await authAPI.getCurrentUser();
      setUser(response.data.user);
      return response.data.user;
    } catch (err) {
      console.error("Error fetching user from backend:", err);
      setError(err.message || "Failed to fetch user data");
      setUser(null);
      throw err;
    }
  };

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      
      if (firebaseUser) {
        // User is signed in with Firebase, fetch full user data from backend
        try {
          await fetchUserFromBackend();
        } catch (err) {
          console.error("Failed to sync user with backend:", err);
          // If backend fetch fails, we still have Firebase user
          // but we set user to null to force re-authentication
          setUser(null);
        }
      } else {
        // User is signed out
        setUser(null);
      }
      
      setLoading(false);
    });

    // Cleanup subscription
    return () => unsubscribe();
  }, []);

  // Refresh user data from backend
  const refreshUser = async () => {
    if (!auth.currentUser) {
      setUser(null);
      return null;
    }
    
    try {
      return await fetchUserFromBackend();
    } catch (err) {
      console.error("Failed to refresh user:", err);
      return null;
    }
  };

  // Update user profile
  const updateProfile = async (data) => {
    try {
      setError(null);
      const response = await authAPI.updateProfile(data);
      setUser(response.data.user);
      return response.data.user;
    } catch (err) {
      console.error("Error updating profile:", err);
      setError(err.message || "Failed to update profile");
      throw err;
    }
  };

  const value = {
    user,              // User data from backend
    loading,           // Loading state
    error,             // Error state
    refreshUser,       // Function to refresh user data
    updateProfile,     // Function to update user profile
    isAuthenticated: !!user, // Boolean for authentication status
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
