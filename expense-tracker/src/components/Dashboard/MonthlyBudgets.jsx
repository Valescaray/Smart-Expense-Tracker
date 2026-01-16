import { useState, useEffect } from "react";
import Analyticsui1 from "@/ui/Analyticsui1";
import Options from "@/ui/Options";
import BudgetMeter from "@/ui/BudgetMeter";
import { useNavigate } from "react-router-dom";
import { budgetAPI } from "@/api/services";

function MonthlyBudgets() {
  const navigate = useNavigate();
  const [budgets, setBudgets] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await budgetAPI.getCurrent();
      const budgetData = response.data;
      
      if (budgetData) {
        setBudgets([budgetData]);
        setSelectedBudget(budgetData);
      }
    } catch (err) {
      console.error('Error fetching budgets:', err);
      setError(err.message || 'Failed to load budgets');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculatePercentage = (spent, total) => {
    if (!total) return 0;
    return ((spent / total) * 100).toFixed(2);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-2 row-end-3">
        <Analyticsui1 title="Monthly budgets" />
        <div className="animate-pulse mt-4">
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !selectedBudget) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-2 row-end-3">
        <Analyticsui1 title="Monthly budgets" />
        <div className="text-center py-8 text-gray-500">
          <p>{error || 'No active budget found'}</p>
          <button
            onClick={() => navigate('/budgetpage')}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Create Budget
          </button>
        </div>
      </div>
    );
  }

  const spent = selectedBudget.total_spent || 0;
  const total = selectedBudget.total_amount || 0;
  const left = total - spent;
  const percentage = calculatePercentage(spent, total);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-2 row-end-3">
      <Analyticsui1 title="Monthly budgets">
        {budgets.length > 1 && (
          <Options 
            options={budgets.map(b => b.name)} 
            onSelect={(name) => {
              const budget = budgets.find(b => b.name === name);
              setSelectedBudget(budget);
            }}
          />
        )}
      </Analyticsui1>

      <BudgetMeter spentPercentage={`${percentage}% spent`}>
        <div className="flex justify-between w-full px-5 text-black font-semibold">
          <div className="flex gap-2 items-end justify-end">
            <span className="text-xl text-green-400 font-bold">
              {formatCurrency(spent)}
            </span>
            <span className="text-gray-500 text-[12px]">
              of {formatCurrency(total)}
            </span>
          </div>
          <div className="flex gap-2 items-end justify-end">
            <span className="text-gray-500 text-[12px]">Left:</span>
            <span className={`text-xl font-bold ${left < 0 ? 'text-red-500' : ''}`}>
              {formatCurrency(Math.abs(left))}
            </span>
          </div>
        </div>
      </BudgetMeter>
      
      <div className="mt-3 flex justify-end">
        <button
          onClick={() => navigate("/monthly-budgets")}
          className="px-3 py-2 text-sm rounded-md bg-gray-900 text-white hover:bg-gray-800"
        >
          View details
        </button>
      </div>
    </div>
  );
}

export default MonthlyBudgets;
