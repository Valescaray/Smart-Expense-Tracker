import { useMemo, useState, useEffect } from "react";
import Analyticsui1 from "@/ui/Analyticsui1";
import TransactionsTable from "@/ui/Table";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { transactionAPI } from "@/api/services";

function Transactions() {
  const [open, setOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchRecentTransactions();
  }, []);

  useEffect(() => {
    if (open) {
      fetchAllTransactions();
    }
  }, [open]);

  const fetchRecentTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await transactionAPI.getRecent(5);
      setTransactions(response.data || []);
    } catch (err) {
      console.error('Error fetching recent transactions:', err);
      setError(err.message || 'Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllTransactions = async () => {
    try {
      const response = await transactionAPI.getAll();
      setAllTransactions(response.data || []);
    } catch (err) {
      console.error('Error fetching all transactions:', err);
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim()) {
      try {
        const response = await transactionAPI.getAll({ search: value });
        setAllTransactions(response.data || []);
      } catch (err) {
        console.error('Error searching transactions:', err);
      }
    } else {
      fetchAllTransactions();
    }
  };

  const displayTransactions = useMemo(() => {
    return transactions.map(t => ({
      amount: t.amount,
      date: new Date(t.transaction_date).toLocaleDateString(),
      time: new Date(t.transaction_date).toLocaleTimeString(),
      category: t.category_name || 'Uncategorized',
      account: t.account_name || 'Unknown',
    }));
  }, [transactions]);

  const displayAllTransactions = useMemo(() => {
    return allTransactions.map(t => ({
      amount: t.amount,
      date: new Date(t.transaction_date).toLocaleDateString(),
      time: new Date(t.transaction_date).toLocaleTimeString(),
      category: t.category_name || 'Uncategorized',
      account: t.account_name || 'Unknown',
    }));
  }, [allTransactions]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-3 row-end-5">
        <Analyticsui1 title="Transactions">
          <button className="text-green-600 underline hover:text-green-700" disabled>
            View all
          </button>
        </Analyticsui1>
        <div className="animate-pulse space-y-2 mt-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-12 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-3 row-end-5">
        <Analyticsui1 title="Transactions" />
        <div className="text-red-500 text-center py-8">
          <p className="font-semibold">Error loading transactions</p>
          <p className="text-sm">{error}</p>
          <button 
            onClick={fetchRecentTransactions}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 col-start-2 col-end-3 row-start-3 row-end-5">
      <Analyticsui1 title="Transactions">
        <button
          className="text-green-600 underline hover:text-green-700"
          onClick={() => setOpen(true)}
        >
          View all
        </button>
      </Analyticsui1>
      <TransactionsTable data={displayTransactions} onCategoryAdded={fetchRecentTransactions} />

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative z-10 w-full max-w-4xl px-4">
            <Card className="overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle>All transactions</CardTitle>
                <CardDescription>Complete list for this period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-3 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Search by category or account..."
                    className="h-9 w-full rounded-md border px-3 text-sm"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                  <Button variant="outline" onClick={fetchAllTransactions}>Refresh</Button>
                </div>
                <div className="bg-white rounded-lg border max-h-96 overflow-y-auto">
                  <TransactionsTable data={displayAllTransactions} onCategoryAdded={fetchAllTransactions} />
                </div>
              </CardContent>
              <CardFooter className="justify-end">
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;
