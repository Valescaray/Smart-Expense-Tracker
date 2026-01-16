import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { budgetAPI, accountAPI } from "@/api/services";
import { useNavigate } from "react-router-dom";

function AddBudget() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [limit, setLimit] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      fetchAccounts();
      // Set default dates (current month)
      const now = new Date();
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      setStartDate(firstDay.toISOString().split('T')[0]);
      setEndDate(lastDay.toISOString().split('T')[0]);
    }
  }, [open]);

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAll();
      setAccounts(response.data || []);
    } catch (err) {
      console.error('Error fetching accounts:', err);
    }
  };

  const validateForm = () => {
    if (!name.trim()) {
      setError('Budget name is required');
      return false;
    }
    if (!limit || parseFloat(limit) <= 0) {
      setError('Please enter a valid budget limit');
      return false;
    }
    if (!startDate || !endDate) {
      setError('Start and end dates are required');
      return false;
    }
    if (new Date(startDate) >= new Date(endDate)) {
      setError('End date must be after start date');
      return false;
    }
    if (!selectedAccount) {
      setError('Please select an account');
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    setError(null);
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      
      // Create budget
      const budgetData = {
        name: name.trim(),
        total_limit: parseFloat(limit),
        start_date: startDate,
        end_date: endDate,
        account_id: selectedAccount,
      };

      await budgetAPI.create(budgetData);

      // Reset form and close dialog
      setName("");
      setLimit("");
      setSelectedAccount("");
      setOpen(false);
      
      // Navigate to budgets page or refresh
      // If we are already on a page that needs update, we might need to trigger refresh
      navigate(0); // Refresh current page or navigate
    } catch (err) {
      console.error('Error creating budget:', err);
      setError(err.message || 'Failed to create budget');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-md p-4">
      <h1 className="font-bold text-lg">Budget</h1>
      <p className="text-sm text-gray-600 mb-4">
        Effortlessly create and manage unlimited budgets. Link a specific account 
        to track spending against your set limit for the period.
      </p>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="w-[300px]">Add a budget</Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Budget</DialogTitle>
          </DialogHeader>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <Card>
            <CardContent className="space-y-4 mt-3">
              <div className="space-y-1">
                <Label htmlFor="bname">Budget name *</Label>
                <Input
                  id="bname"
                  placeholder="e.g., Personal, Monthly Expenses"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="blimit">Monthly limit (₦) *</Label>
                <Input
                  id="blimit"
                  type="number"
                  placeholder="20000"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="start-date">Start Date *</Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="end-date">End Date *</Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="account">Linked Account *</Label>
                <select
                  id="account"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={selectedAccount}
                  onChange={(e) => setSelectedAccount(e.target.value)}
                >
                  <option value="">Select an account</option>
                  {accounts.map(acc => (
                    <option key={acc.id} value={acc.id}>
                      {acc.name} ({acc.type}) - ₦{parseFloat(acc.balance).toLocaleString()}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500">
                  Select the account to track expenses from
                </p>
              </div>
            </CardContent>
          </Card>

          <DialogFooter className="mt-4">
            <Button 
              variant="outline" 
              onClick={() => setOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Save Budget'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddBudget;
