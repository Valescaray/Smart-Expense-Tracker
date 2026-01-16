export const monthlySummary = {
  totalLimit: 20000,
  spent: 10312,
};

export const categories = [
  { id: "groceries", name: "Groceries", limit: 6000, spent: 4312 },
  { id: "rent", name: "Rent", limit: 8000, spent: 8000 },
  { id: "transport", name: "Transport", limit: 3000, spent: 1650 },
  { id: "utilities", name: "Utilities", limit: 2000, spent: 900 },
  { id: "entertainment", name: "Entertainment", limit: 1000, spent: 450 },
];

export const monthlyHistory = [
  { date: "2025-01-01", limit: 20000, spent: 7200 },
  { date: "2025-02-01", limit: 20000, spent: 8800 },
  { date: "2025-03-01", limit: 20000, spent: 9400 },
  { date: "2025-04-01", limit: 20000, spent: 10120 },
  { date: "2025-05-01", limit: 20000, spent: 10312 },
];

export const recentActivity = [
  { id: "t1", amount: 850, date: "2025-05-24", category: "Groceries" },
  { id: "t2", amount: 420, date: "2025-05-22", category: "Utilities" },
  { id: "t3", amount: 199, date: "2025-05-20", category: "Entertainment" },
  { id: "t4", amount: 1200, date: "2025-05-18", category: "Transport" },
];

export function formatMoney(n) {
  return "₦" + Number(n).toLocaleString();
}


