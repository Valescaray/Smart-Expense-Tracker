import { CiSearch } from "react-icons/ci";
import { IoMdNotifications } from "react-icons/io";
import { RiArrowDropDownLine } from "react-icons/ri";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { Link } from "react-router-dom";

function DashHeader() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="grid col-start-2 sticky top-0 z-50 col-end-3 bg-white shadow-2xl">
      <div className="flex justify-between items-center p-2 px-2">
        {/* search bar */}
        <form className="flex items-center gap-2 bg-gray-100 p-2 rounded-md w-30 ">
          <CiSearch />
          <input
            type="text"
            placeholder="Search..."
            className="border-none bg-transparent focus:outline-none w-80 h-5"
          />
        </form>

        <div className="flex items-center gap-5">
          {/* 2Half */}

          {/* notifications */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-gray-200 p-1 rounded-md shadow-sm">
              <span className="text-sm">En</span>
              <RiArrowDropDownLine />
            </div>
            <button
              onClick={toggleTheme}
              className="bg-gray-200 p-1 rounded-md shadow-sm hover:bg-gray-300 transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="text-lg" size={18} />
              ) : (
                <Moon className="text-lg" size={18} />
              )}
            </button>
            <span className="bg-gray-200 p-1 px-2 rounded-md shadow-sm">
              <IoMdNotifications className="text-xl" />
            </span>
          </div>

          {/* profile */}
          <Link to="/profile">
            <div className="flex items-center gap-2 bg-gray-200 p-1 px-2 rounded-md w-30 shadow-sm hover:bg-gray-300 transition-colors cursor-pointer">
              <div className="flex items-center gap-1">
                <img
                  className="w-6 h-6 rounded-full"
                  src="https://i.pravatar.cc/150?img=5"
                  alt="profile"
                  style={{ width: "24px", height: "24px" }}
                />
                <h1 className="text-xs">Mary Doe</h1>
              </div>
              <RiArrowDropDownLine />
            </div>
          </Link>

          {/* Half */}
        </div>
      </div>
    </div>
  );
}

export default DashHeader;
