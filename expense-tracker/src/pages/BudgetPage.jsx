import { useState, useEffect } from "react";
import AddBudget from "../components/Budgets/AddBudget";
import CategoryLimit from "../components/Budgets/CategoryLimit";
import FinancialGoal from "../components/Budgets/FinancialGoal";
import PersonalBudget from "../components/Budgets/PersonalBudget";
import PersonalCategories from "../components/Budgets/PersonalCategories";
import { budgetAPI, transactionAPI } from "../api/services";

function BudgetPage() {
  const [budgets, setBudgets] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [stats, setStats] = useState({ spent: 0, remaining: 0, percentage: 0 });

  useEffect(() => {
    fetchBudgets();
  }, []);

  useEffect(() => {
    if (selectedBudget) {
      calculateStats();
    }
  }, [selectedBudget]);

  const fetchBudgets = async () => {
    try {
      const response = await budgetAPI.getAll();
      const list = response.data || [];
      setBudgets(list);
      if (list.length > 0) setSelectedBudget(list[0]);
    } catch (e) {
      console.error("Error fetching budgets", e);
    }
  };

  const calculateStats = async () => {
    try {
      const transactionsRes = await transactionAPI.getAll({
        accountId: selectedBudget.account_id,
        startDate: selectedBudget.start_date.split('T')[0],
        endDate: selectedBudget.end_date.split('T')[0],
        type: 'expense'
      });
      const transactions = transactionsRes.data || [];
      const spent = transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
      const balance = parseFloat(selectedBudget.account_balance || 0);
      const limit = parseFloat(selectedBudget.total_limit || 0);
      
      setStats({
        spent,
        remaining: balance - spent,
        percentage: limit > 0 ? (spent / limit) * 100 : 0
      });
    } catch (e) {
      console.error("Error calculating stats", e);
    }
  };

  return (
    <div className="grid grid-cols-[1fr_2fr] grid-rows-[auto_8px_auto_auto] gap-4 p-4  ">
      <AddBudget />
      {selectedBudget ? (
        <PersonalBudget 
          budget={selectedBudget} 
          budgets={budgets} 
          stats={stats} 
          onSelectBudget={(id) => {
             const b = budgets.find(b => b.id === id);
             if(b) setSelectedBudget(b);
          }}
        />
      ) : (
        <div className="bg-white shadow-md grid col-start-2 col-end-3 row-span-2 p-4 flex items-center justify-center">
             <p className="text-gray-500">No active budgets. Create one to get started.</p>
        </div>
      )}
      <PersonalCategories />
      <CategoryLimit />
      <FinancialGoal />
    </div>
  );
}

export default BudgetPage;
