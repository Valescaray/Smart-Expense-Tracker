// mockData.js
export const summaryMock = {
  balance: { amount: 50450, change: 12 },
  expense: { amount: 20230, change: -35 },
  savings: { amount: 10750, change: 25 },
  income: { amount: 16980, change: 45 },
};

export const historyMock = {
  balance: [
    { date: "2025-01-01", value: 40000 },
    { date: "2025-02-01", value: 42000 },
    { date: "2025-03-01", value: 45000 },
    { date: "2025-04-01", value: 48000 },
    { date: "2025-05-01", value: 50450 },
  ],
  expense: [
    { date: "2025-05-01", value: 1800 },
    { date: "2025-06-01", value: 2300 },
    { date: "2025-07-01", value: 2200 },
    { date: "2025-08-01", value: 2600 },
    { date: "2025-09-01", value: 20230 / 12 }, // sample
  ],
  savings: [
    { date: "2025-01-01", value: 300 },
    { date: "2025-02-01", value: 400 },
    { date: "2025-03-01", value: 500 },
    { date: "2025-04-01", value: 700 },
    { date: "2025-05-01", value: 1000 },
  ],
  income: [
    { date: "2025-01-01", value: 2500 },
    { date: "2025-02-01", value: 2200 },
    { date: "2025-03-01", value: 2600 },
    { date: "2025-04-01", value: 3000 },
    { date: "2025-05-01", value: 16980 / 5 },
  ],
};

// sample transactions per category
export const transactionsMock = {
  expense: [
    {
      id: 1,
      amount: 1200,
      date: "2025-09-10",
      time: "09:15",
      category: "Groceries",
      account: "Card",
    },
    {
      id: 2,
      amount: 4500,
      date: "2025-09-08",
      time: "14:33",
      category: "Rent",
      account: "Bank",
    },
    {
      id: 3,
      amount: 300,
      date: "2025-09-04",
      time: "20:02",
      category: "Transport",
      account: "Cash",
    },
  ],
  income: [
    {
      id: 1,
      amount: 5000,
      date: "2025-09-01",
      time: "08:00",
      category: "Salary",
      account: "Bank",
    },
    {
      id: 2,
      amount: 800,
      date: "2025-09-15",
      time: "12:00",
      category: "Freelance",
      account: "Card",
    },
  ],
};
