import { MdSpaceDashboard } from "react-icons/md";
import { GiExpense } from "react-icons/gi";
import { NavLink } from "react-router-dom";

import { MdAccountBalanceWallet } from "react-icons/md";
import { IoMdAnalytics } from "react-icons/io";
import { TbMessageChatbot } from "react-icons/tb";
import { IoIosSettings } from "react-icons/io";

function MainNav() {
  return (
    <div className="mt-8">
      <div className="p-0 m-0 border-b-[0.2px] border-green-900 pb-5 ">
        <h1 className="p-0 m-0 text-green-300 text-xs uppercase">General</h1>

        <ul className="space-y-3 mt text-green-100 text-sm mt-4 ">
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `flex items-center space-x-2 text-green-100 ${
                  isActive
                    ? "font-bold bg-green-900 h-10 px-2 rounded-lg shadow-md"
                    : "text-green-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <MdSpaceDashboard
                    className={isActive ? "text-yellow-500" : "text-green-100"}
                  />
                  <span>Dashboard</span>
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/expense"
              className={({ isActive }) =>
                `flex items-center space-x-2 text-green-100 ${
                  isActive
                    ? "font-bold bg-green-900 h-10 px-2 rounded-lg shadow-md"
                    : "text-green-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <GiExpense
                    className={isActive ? "text-yellow-500" : "text-green-100"}
                  />
                  <span>Expense</span>
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/budgetpage"
              className={({ isActive }) =>
                `flex items-center space-x-2 text-green-100 ${
                  isActive
                    ? "font-bold bg-green-900 h-10 px-2 rounded-lg shadow-md"
                    : "text-green-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <MdAccountBalanceWallet
                    className={isActive ? "text-yellow-500" : "text-green-100"}
                  />
                  <span>Budget</span>
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/analytics"
              className={({ isActive }) =>
                `flex items-center space-x-2 text-green-100 ${
                  isActive
                    ? "font-bold bg-green-900 h-10 px-2 rounded-lg shadow-md"
                    : "text-green-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <IoMdAnalytics
                    className={isActive ? "text-yellow-500" : "text-green-100"}
                  />
                  <span>i Analytics</span>
                </>
              )}
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="p-0 m-0 mt-3 ">
        <h1 className="p-0 m-0  text-green-300 text-xs uppercase">System</h1>
        <ul className="m-0 p-0 space-y-2 text-green-100 text-sm mt-4">
          <li>
            <NavLink
              to="/chatbot"
              className={({ isActive }) =>
                `flex items-center space-x-2 text-green-100 ${
                  isActive
                    ? "font-bold bg-green-900 h-10 px-2 rounded-lg shadow-md"
                    : "text-green-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <TbMessageChatbot
                    className={isActive ? "text-yellow-500" : "text-green-100"}
                  />
                  <span>Chatbot</span>
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `flex items-center space-x-2 text-green-100 ${
                  isActive
                    ? "font-bold bg-green-900 h-10 px-2 rounded-lg shadow-md"
                    : "text-green-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <IoIosSettings
                    className={isActive ? "text-yellow-500" : "text-green-100"}
                  />
                  <span>Settings</span>
                </>
              )}
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default MainNav;
