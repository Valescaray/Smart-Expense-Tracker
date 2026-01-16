/* eslint-disable react/prop-types */

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { AiOutlineRise, AiOutlineFall } from "react-icons/ai";
import { transactionAPI, analyticsAPI } from "@/api/services";

function formatMoney(n) {
  return "₦" + Number(n).toLocaleString();
}

function Hero({ title, amount, change }) {
  const positive = change >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-white/60 via-white to-white/40 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4"
    >
      <div>
        <h3 className="text-sm text-gray-500">{title}</h3>
        <h2 className="text-3xl font-bold mt-1">{formatMoney(amount)}</h2>
        <p
          className={`inline-flex items-center gap-2 mt-2 text-sm font-medium ${
            positive ? "text-green-600" : "text-red-600"
          }`}
        >
          {positive ? <AiOutlineRise /> : <AiOutlineFall />} {Math.abs(change)}%
          this month
        </p>
      </div>

      <div className="mt-2 md:mt-0">
        <button
          onClick={() => window.history.back()}
          className="px-3 py-2 bg-gray-100 rounded-md shadow-sm text-sm"
        >
          ← Back
        </button>
      </div>
    </motion.div>
  );
}

function TransactionsTable({ list }) {
  if (!list || list.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h4 className="text-sm font-semibold mb-3">Recent transactions</h4>
        <p className="text-gray-500 text-sm">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <h4 className="text-sm font-semibold mb-3">Recent transactions</h4>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-xs text-gray-500 uppercase border-b">
            <tr>
              <th className="py-2 px-2 font-medium">Amount</th>
              <th className="py-2 px-2 font-medium">Date</th>
              <th className="py-2 px-2 font-medium">Time</th>
              <th className="py-2 px-2 font-medium">Category</th>
              <th className="py-2 px-2 font-medium">Account</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {list.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="py-2 px-2 font-semibold whitespace-nowrap">{formatMoney(t.amount)}</td>
                <td className="py-2 px-2 whitespace-nowrap">{new Date(t.transaction_date).toLocaleDateString()}</td>
                <td className="py-2 px-2 whitespace-nowrap">{t.transaction_time || 'N/A'}</td>
                <td className="py-2 px-2 truncate max-w-[100px]" title={t.category_name || t.category}>
                  {t.category_name || t.category}
                </td>
                <td className="py-2 px-2 truncate max-w-[100px]" title={t.account_name || t.account}>
                  {t.account_name || t.account}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function BudgetDetailPage() {
  const { category } = useParams(); // e.g. "expense", "income", "balance", "savings"
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchData();
  }, [category]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch summary data
      const summaryResponse = await transactionAPI.getSummary();
      setSummary(summaryResponse.data);

      // Determine transaction type filter based on category
      let typeFilter = null;
      if (category === "expense" || category === "income") {
        typeFilter = category;
      }

      // Fetch transactions
      const transactionsResponse = await transactionAPI.getAll({
        type: typeFilter,
        limit: 10,
      });
      setTransactions(transactionsResponse.data || []);

      // Fetch monthly trends for chart
      const trendsResponse = await analyticsAPI.getMonthlyTrends();
      const trends = trendsResponse.data || [];
      
      // Transform trends data for the chart
      const transformedData = trends.map((item) => ({
        name: new Date(item.month).toLocaleString("default", { month: "short" }),
        value: getCategoryValue(item, category),
      }));
      setChartData(transformedData);

    } catch (err) {
      console.error("Error fetching budget detail data:", err);
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const getCategoryValue = (trendItem, cat) => {
    switch (cat) {
      case "expense":
        return parseFloat(trendItem.total_expenses || 0);
      case "income":
        return parseFloat(trendItem.total_income || 0);
      case "savings":
        return parseFloat(trendItem.total_income || 0) - parseFloat(trendItem.total_expenses || 0);
      case "balance":
        // For balance, we'd need cumulative data, but for now use savings as proxy
        return parseFloat(trendItem.total_income || 0) - parseFloat(trendItem.total_expenses || 0);
      default:
        return 0;
    }
  };

  const getCategoryData = () => {
    if (!summary) return { amount: 0, change: 0 };

    switch (category?.toLowerCase()) {
      case "expense":
        return { amount: summary.monthly_expense, change: summary.expenseChange };
      case "income":
        return { amount: summary.monthly_income, change: summary.incomeChange };
      case "savings":
        return { amount: summary.savings, change: summary.savingsChange };
      case "balance":
        return { amount: summary.total_balance, change: summary.balanceChange };
      default:
        return { amount: 0, change: 0 };
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl p-6 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-12 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          <p className="font-semibold">Error loading data</p>
          <p className="text-sm">{error}</p>
          <button
            onClick={fetchData}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const categoryData = getCategoryData();

  return (
    <div className="space-y-6">
      <Hero
        title={category?.toUpperCase() || "OVERVIEW"}
        amount={categoryData.amount}
        change={categoryData.change}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-4">
          <h4 className="text-sm font-semibold mb-3">Trend</h4>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              {/* Use Bar for expense, Line for others */}
              {category === "expense" ? (
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#f87171" radius={[6, 6, 0, 0]}>
                    {chartData.map((c, i) => (
                      <Cell key={i} />
                    ))}
                  </Bar>
                </BarChart>
              ) : (
                <LineChart
                  data={chartData}
                  margin={{
                    top: 5,
                    right: 0,
                    left: 0,
                    bottom: 5,
                  }}
                >
                  <XAxis dataKey="name" />
                  <YAxis width="auto" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#84d88f"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 shadow-sm">
              <p className="text-xs text-gray-600">Insight</p>
              <p className="mt-2 font-semibold">
                This month's {category}{" "}
                {categoryData.change >= 0 ? "increased" : "decreased"} by{" "}
                {Math.abs(categoryData.change)}% compared to last month.
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-xs text-gray-600">Summary</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Current Month</span>
                  <span>{formatMoney(categoryData.amount)}</span>
                </li>
                <li className="flex justify-between">
                  <span>Change</span>
                  <span className={categoryData.change >= 0 ? "text-green-600" : "text-red-600"}>
                    {categoryData.change >= 0 ? "+" : ""}{categoryData.change}%
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <TransactionsTable list={transactions} />

          <div className="bg-white rounded-xl shadow-sm p-4">
            <h4 className="text-sm font-semibold">Quick actions</h4>
            <div className="mt-3 flex flex-col gap-2">
              <button 
                className="px-3 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => navigate("/expense")}
              >
                Add transaction
              </button>
              <button
                className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200"
                onClick={() => navigate(-1)}
              >
                Back to summary
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
