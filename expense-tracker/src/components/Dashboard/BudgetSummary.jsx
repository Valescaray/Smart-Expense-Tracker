import { useState, useEffect } from 'react';
import BudgetCards from "@/ui/BudgetCards";
import { PiMoneyDuotone } from "react-icons/pi";
import { MdAccountBalanceWallet } from "react-icons/md";
import { GiExpense } from "react-icons/gi";
import { MdSavings } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { transactionAPI } from "@/api/services";

function BudgetSummary() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await transactionAPI.getSummary();
      setSummary(response.data);
    } catch (err) {
      console.error('Error fetching summary:', err);
      setError(err.message || 'Failed to load summary');
    } finally {
      setLoading(false);
    }
  };

  // Default values while loading or on error
  const defaultSummary = {
    balance: 0,
    balanceChange: 0,
    expense: 0,
    expenseChange: 0,
    savings: 0,
    savingsChange: 0,
    income: 0,
    incomeChange: 0,
  };

  const data = summary || defaultSummary;

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Format percentage
  const formatPercentage = (value) => {
    return `${Math.abs(value).toFixed(1)}%`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-1 row-end-2">
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-24 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-1 row-end-2">
        <div className="text-red-500 text-center">
          <p className="font-semibold">Error loading summary</p>
          <p className="text-sm">{error}</p>
          <button 
            onClick={fetchSummary}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-1 row-end-2">
      <div className="grid grid-cols-2 gap-4">
        <BudgetCards
          title="BALANCE"
          amount={formatCurrency(data.total_balance)}
          percentage={formatPercentage(data.balanceChange)}
          logo={<MdAccountBalanceWallet />}
          stat={data.balanceChange >= 0 ? "up" : "down"}
          onClick={() => navigate("/details/balance")}
        />

        <BudgetCards
          title="EXPENSE"
          amount={formatCurrency(data.monthly_expense)}
          percentage={formatPercentage(data.expenseChange)}
          logo={<GiExpense />}
          stat={data.expenseChange >= 0 ? "down" : "up"} // Inverted for expenses
          onClick={() => navigate("/details/expense")}
        />

        <BudgetCards
          title="SAVINGS"
          amount={formatCurrency(data.savings)}
          percentage={formatPercentage(data.savingsChange)}
          logo={<MdSavings />}
          stat={data.savingsChange >= 0 ? "up" : "down"}
          onClick={() => navigate("/details/savings")}
        />

        <BudgetCards
          title="INCOME"
          amount={formatCurrency(data.monthly_income)}
          percentage={formatPercentage(data.incomeChange)}
          logo={<PiMoneyDuotone />}
          stat={data.incomeChange >= 0 ? "up" : "down"}
          onClick={() => navigate("/details/income")}
        />
      </div>
    </div>
  );
}

export default BudgetSummary;
