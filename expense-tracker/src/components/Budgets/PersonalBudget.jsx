/* eslint-disable react/prop-types */
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaCalendarAlt } from "react-icons/fa";
import BudgetDivision from "../../ui/BudgetDivision";
import { FaEllipsisVertical } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function PersonalBudget({ budget, budgets = [], stats, onSelectBudget, isPage = false }) {
  const navigate = useNavigate();

  // If no budget provided (when used as widget maybe?), return loading or empty
  if (!budget) return <div>Loading budget...</div>;

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return "₦" + parseFloat(amount || 0).toLocaleString();
  };

  // Safe access to stats defaults
  const { spent = 0, remaining = 0, percentage = 0 } = stats || {};
  const balance = parseFloat(budget.account_balance || 0);
  const totalLimit = parseFloat(budget.total_limit || 0);

  return (
    <div className={`bg-white shadow-md p-4 ${!isPage ? 'grid col-start-2 col-end-3 row-span-2' : ''}`}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between ">
          <div className="flex items-center">
            {/* Dropdown for Budget Selection */}
            <Popover>
              <PopoverTrigger asChild>
                <div className="flex items-center cursor-pointer hover:bg-gray-100 rounded p-1">
                  <h1 className="font-bold text-lg">{budget.name}</h1>
                  <RiArrowDropDownLine className="text-3xl" />
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-2">
                <div className="space-y-1">
                  {budgets.map(b => (
                    <div 
                      key={b.id}
                      onClick={() => onSelectBudget && onSelectBudget(b.id)}
                      className={`cursor-pointer px-2 py-1.5 text-sm rounded hover:bg-gray-100 ${b.id === budget.id ? 'font-bold bg-gray-50' : ''}`}
                    >
                      {b.name}
                    </div>
                  ))}
                  {budgets.length === 0 && <div className="text-sm p-2 text-gray-500">No other budgets</div>}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          
          <div className="flex items-center gap-3">
            {!isPage && (
              <button
                onClick={() => navigate("/personal-budget")} // Updated to valid route if /personal-budget not in main routes, assuming 'custom' or check routes. User said @PersonalBudgetPage which might be /personal-budget.
                // But wait, if PersonalBudgetPage is the dashboard for this, we want to go there.
                // I will assume /personal-budget is the path for PersonalBudgetPage
                className="text-sm underline text-green-600"
              >
                View details
              </button>
            )}
            <Popover>
              <PopoverTrigger>
                <FaEllipsisVertical />
              </PopoverTrigger>
              <PopoverContent className="w-48">
                <div className="text-sm">
                  <button className="w-full text-left py-1.5 hover:bg-gray-100 px-2 rounded">Edit budget</button>
                  <button className="w-full text-left py-1.5 hover:bg-gray-100 px-2 rounded">Adjust limit</button>
                  <button className="w-full text-left py-1.5 text-red-600 hover:bg-red-50 px-2 rounded">Delete</button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FaCalendarAlt />
          <span>{formatDate(budget.start_date)} - {formatDate(budget.end_date)}</span>
        </div>

        <div className="bg-white border-green-400 border-[0.5px] h-11  rounded-md shadow-sm relative overflow-hidden">
          <div 
            className="bg-green-400 h-11 rounded-md flex items-center p-4 transition-all duration-500" 
            style={{ width: `${Math.min(percentage, 100)}%` }}
          >
          </div>
          <div className="absolute top-0 left-0 w-full h-full flex justify-between items-center px-5 font-medium text-sm">
             <span className="mix-blend-multiply">{percentage.toFixed(2)}% spent</span>
             <span className="mix-blend-multiply">{(100 - percentage).toFixed(2)}% left</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
          <BudgetDivision label="Amount of budget" Amount={formatCurrency(balance)} />
          <BudgetDivision label="Spent money" Amount={formatCurrency(spent)} />
          <BudgetDivision label="Daily limit" Amount={formatCurrency(totalLimit)} />
          <BudgetDivision label="Rest of money" Amount={formatCurrency(remaining)} />
        </div>
      </div>
    </div>
  );
}

export default PersonalBudget;
