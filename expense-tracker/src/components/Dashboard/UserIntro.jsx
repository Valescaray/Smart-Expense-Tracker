import { useAuth } from "@/contexts/AuthContext";

function UserIntro() {
  const { user, loading } = useAuth();
  
  // Extract first name from display_name
  const getFirstName = () => {
    if (!user?.display_name) return "User";
    return user.display_name.split(' ')[0];
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 col-start-1 col-end-2 row-start-1 row-end-2">
      <div className="h-full flex flex-col justify-center">
        <h2 className="text-4xl font-semibold mb-2 text-green-800">
          Welcome Back,<br></br> {loading ? "..." : getFirstName()}!
        </h2>
        <p className="text-gray-600">
          Analyze current financial activities for this month and move towards
          your financial goals
        </p>
      </div>
    </div>
  );
}

export default UserIntro;
