import { useAuth } from '../contexts/AuthContext';

/**
 * Example component demonstrating how to use the useAuth hook
 * to access user data from the backend
 */
function UserProfileExample() {
  const { 
    user,              // User data from backend
    loading,           // Loading state
    error,             // Error state
    refreshUser,       // Function to refresh user data
    updateProfile,     // Function to update user profile
    isAuthenticated    // Boolean for authentication status
  } = useAuth();

  // Handle loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-600">Loading user data...</div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600">Error: {error}</p>
        <button 
          onClick={refreshUser}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  // Handle unauthenticated state
  if (!isAuthenticated) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">Please log in to view your profile</p>
      </div>
    );
  }

  // Render user profile
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>
      
      <div className="space-y-3">
        <div>
          <label className="text-sm text-gray-500">User ID</label>
          <p className="font-medium">{user.id}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Email</label>
          <p className="font-medium">{user.email}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Display Name</label>
          <p className="font-medium">{user.display_name || 'Not set'}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Currency</label>
          <p className="font-medium">{user.currency}</p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Member Since</label>
          <p className="font-medium">
            {new Date(user.created_at).toLocaleDateString()}
          </p>
        </div>
        
        <div>
          <label className="text-sm text-gray-500">Last Updated</label>
          <p className="font-medium">
            {new Date(user.updated_at).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={refreshUser}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Refresh Data
        </button>
        
        <button
          onClick={async () => {
            try {
              await updateProfile({
                display_name: 'Updated Name',
                currency: 'USD'
              });
              alert('Profile updated!');
            } catch (err) {
              alert('Update failed: ' + err.message);
            }
          }}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Update Profile (Demo)
        </button>
      </div>
    </div>
  );
}

export default UserProfileExample;
