/* eslint-disable react/prop-types */
import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { monthlySummary, categories, monthlyHistory, recentActivity, formatMoney } from "@/utils/monthlyBudgetsMock";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Area, AreaChart } from "recharts";

function SummaryCards() {
  const left = monthlySummary.totalLimit - monthlySummary.spent;
  const pct = Math.min(100, Math.round((monthlySummary.spent / monthlySummary.totalLimit) * 100));
  const items = [
    { label: "Total limit", value: formatMoney(monthlySummary.totalLimit) },
    { label: "Spent", value: formatMoney(monthlySummary.spent) },
    { label: "Left", value: formatMoney(left) },
    { label: "% Spent", value: pct + "%" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((it) => (
        <Card key={it.label}>
          <CardHeader className="pb-2">
            <CardDescription>{it.label}</CardDescription>
            <CardTitle className="text-2xl">{it.value}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

function CategoriesTable() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Categories</CardTitle>
        <CardDescription>Per-category limits and spending</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="py-2 text-left">Category</th>
                <th className="py-2 text-right">Spent</th>
                <th className="py-2 text-right">Limit</th>
                <th className="py-2">Progress</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => {
                const pct = Math.min(100, Math.round((c.spent / c.limit) * 100));
                return (
                  <tr key={c.id} className="border-t">
                    <td className="py-3">{c.name}</td>
                    <td className="py-3 text-right text-rose-600 font-medium">{formatMoney(c.spent)}</td>
                    <td className="py-3 text-right">{formatMoney(c.limit)}</td>
                    <td className="py-3">
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div
                          className={`h-2 rounded-full ${pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-emerald-500"}`}
                          style={{ width: pct + "%" }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function TrendChart() {
  const data = useMemo(
    () =>
      monthlyHistory.map((m) => ({
        name: new Date(m.date).toLocaleString("default", { month: "short" }),
        spent: m.spent,
        limit: m.limit,
      })),
    []
  );
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Monthly trend</CardTitle>
        <CardDescription>Spending vs limit over time</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="limit" stroke="#93c5fd" fill="#dbeafe" strokeWidth={2} />
              <Area type="monotone" dataKey="spent" stroke="#fda4af" fill="#ffe4e6" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function Activity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
        <CardDescription>Latest transactions impacting this month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="py-2 text-left">Category</th>
                <th className="py-2 text-left">Date</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="py-2">{t.category}</td>
                  <td className="py-2">{t.date}</td>
                  <td className="py-2 text-right">{formatMoney(t.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MonthlyBudgetsPage() {
  const [period, setPeriod] = useState("This month");

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Monthly budgets</h1>
          <p className="text-sm text-gray-500">Track and compare spending against your limits</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="h-9 rounded-md border bg-white px-3 text-sm"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option>This month</option>
            <option>Last month</option>
            <option>Last 3 months</option>
          </select>
          <Button variant="outline">Export CSV</Button>
          <Button>Add transaction</Button>
        </div>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TrendChart />
        </div>
        <CategoriesTable />
      </div>

      <Activity />
    </div>
  );
}


