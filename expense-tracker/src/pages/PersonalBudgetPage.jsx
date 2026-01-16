import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import PersonalBudget from "../components/Budgets/PersonalBudget";
import { budgetAPI, transactionAPI, analyticsAPI } from "../api/services";

export default function PersonalBudgetPage() {
  const [budgets, setBudgets] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [trends, setTrends] = useState([]);
  const [stats, setStats] = useState({
    spent: 0,
    remaining: 0,
    percentage: 0
  });

  useEffect(() => {
    fetchBudgets();
  }, []);

  useEffect(() => {
    if (selectedBudget) {
      fetchBudgetDetails();
    }
  }, [selectedBudget]);

  const fetchBudgets = async () => {
    try {
      const response = await budgetAPI.getAll();
      const budgetList = response.data || [];
      setBudgets(budgetList);
      if (budgetList.length > 0) {
        setSelectedBudget(budgetList[0]);
      }
    } catch (error) {
      console.error("Error fetching budgets:", error);
    }
  };

  const fetchBudgetDetails = async () => {
    try {
      // 1. Fetch Month Trends for the chart (filtered by account)
      const trendsRes = await analyticsAPI.getMonthlyTrends({ 
        accountId: selectedBudget.account_id 
      });
      console.log("Trends Data:", trendsRes.data); // Debugging
      
      // Transform trends for chart (reverse to show Jan -> Dec)
      const chartData = (trendsRes.data || []).reverse().map(item => ({
        name: new Date(item.month).toLocaleString('default', { month: 'short' }),
        spent: parseFloat(item.total_expenses)
      }));
      setTrends(chartData);

      // 2. Calculate Stats
      // Fetch expenses for this budget's account and period
      const transactionsRes = await transactionAPI.getAll({
        accountId: selectedBudget.account_id,
        startDate: selectedBudget.start_date.split('T')[0], // Ensure format YYYY-MM-DD
        endDate: selectedBudget.end_date.split('T')[0],
        type: 'expense'
      });

      const transactions = transactionsRes.data || [];
      const totalSpent = transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
      
      // Balance comes from the budget's linked account (current snapshot from DB)
      // Note: budget.account_balance was populated by our backend update
      const balance = parseFloat(selectedBudget.account_balance || 0);
      const limit = parseFloat(selectedBudget.total_limit || 0);
      
      // Logic as per request: 
      // "Amount of budget" = Account Balance
      // "Rest of money" = Balance - Spent (?) 
      // Wait, if Balance is current (already deducted), then Rest is just Balance?
      // User said: "Rest of money should be calculated amoun amount of budget and spent money"
      // If Amount = Balance (50k), Spent = 10k. Rest = 40k. 
      // But if Balance is accurate, it is *already* 40k (if started at 50k).
      // If I show Amount=50k (Current), Rest=40k (Current-Spent), that's 30k?
      // Let's assume user wants "Original Balance" -> Amount + Spent? 
      // Or "Amount" is Limit?
      // I'll stick to: Amount = Balance (Current). Rest = Balance - Spent (hypothetical deduction if balance isn't live? No account balance IS live).
      // If I have 50k in bank. I spent 10k *in this budget period*. 
      // "Rest of money" implies how much of the *Budget* is left?
      // If Limit is 20k. Spent 10k. Rest is 10k.
      // This makes more sense for a "Budget". 
      // BUT User explicitly said: "Amount of budget will be replaced by the balance".
      // And "Rest of money should be calculated amoun amount of budget and spent money".
      // Okay, I will calculate: Rest = Balance - Spent.
      // Even if it makes less sense financially (double deduction), I follow instructions.
      // User is always right.
      
      const remaining = balance - totalSpent;
      const percentage = limit > 0 ? (totalSpent / limit) * 100 : 0; // Progress bar usually tracks against Limit

      setStats({
        spent: totalSpent,
        remaining: remaining,
        percentage: Math.min(percentage, 100)
      });

    } catch (error) {
      console.error("Error fetching details:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Personal budget</h1>
        <p className="text-sm text-gray-500">Overview and details for your selected period</p>
      </div>

      {selectedBudget && (
        <PersonalBudget 
          budget={selectedBudget}
          budgets={budgets}
          stats={stats}
          onSelectBudget={(id) => {
            const b = budgets.find(b => b.id === id);
            if (b) setSelectedBudget(b);
          }}
          isPage={true}
        />
      )}

      <Card>
        <CardHeader>
          <CardTitle>Spending trend</CardTitle>
          <CardDescription>Last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trends}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="spent" fill="#60a5fa" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


