/* eslint-disable react/prop-types */
import { AiOutlineFall } from "react-icons/ai";
import { AiOutlineRise } from "react-icons/ai";

function BudgetCards({ title, amount, percentage, logo, stat, onClick }) {
  return (
    <div
      className="bg-gray-100 rounded-lg shadow-md flex flex-col w-[220px] h-[110px] hover:scale-105 transition-transform duration-300"
      onClick={onClick}
    >
      <div className="flex justify-between items-center p-4">
        <div>
          <h1 className="text-gray-400 text-xs font-semibold">{title}</h1>
          <h2 className="text-xl font-semibold">{amount}</h2>
        </div>
        <div className="w-10 h-10 bg-white flex items-center justify-center rounded-full text-green-900">
          {logo}
        </div>
      </div>
      <div className="text-xs px-4 flex items-center gap-1">
        <div
          className={`flex items-center gap-1 border-2 px-2 rounded-full ${
            stat === "up" ? "bg-green-200" : "bg-red-200"
          }`}
        >
          <span
            className={`text-sm font-bold ${
              stat === "up" ? "text-green-500" : "text-red-500"
            }`}
          >
            {percentage}{" "}
          </span>
          <span>
            {stat === "up" ? (
              <AiOutlineRise className="text-lg" />
            ) : (
              <AiOutlineFall className="text-lg" />
            )}
          </span>
        </div>
        <h1>than a month ago</h1>
      </div>
    </div>
  );
}

export default BudgetCards;
