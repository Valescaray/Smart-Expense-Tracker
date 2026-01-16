import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { transactionAPI, categoryAPI, accountAPI } from "@/api/services";
import { useNavigate } from "react-router-dom";

function Expense() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    transaction_date: new Date().toISOString().split('T')[0],
    transaction_time: new Date().toTimeString().slice(0, 5),
    category_id: "",
    account_id: "",
    type: "expense",
  });

  const [categories, setCategories] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Category form state
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    type: "expense",
    icon: "",
    icon_color: "#3b82f6",
  });
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [categoryError, setCategoryError] = useState(null);
  const [categorySuccess, setCategorySuccess] = useState(false);

  // Account form state
  const [accountForm, setAccountForm] = useState({
    name: "",
    type: "bank",
    balance: "0",
  });
  const [accountLoading, setAccountLoading] = useState(false);
  const [accountError, setAccountError] = useState(null);
  const [accountSuccess, setAccountSuccess] = useState(false);

  useEffect(() => {
    fetchDropdownData();
  }, []);

  const fetchDropdownData = async () => {
    try {
      const [categoriesRes, accountsRes] = await Promise.all([
        categoryAPI.getAll(),
        accountAPI.getAll(),
      ]);
      setCategories(categoriesRes.data || []);
      setAccounts(accountsRes.data || []);
    } catch (err) {
      console.error('Error fetching dropdown data:', err);
      setError('Failed to load categories and accounts');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCategoryFormChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setCategoryForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAccountFormChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setAccountForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setCategoryError(null);
    setCategorySuccess(false);


    if (!categoryForm.name.trim()) {
      setCategoryError('Category name is required');
      return;
    }

    try {
      setCategoryLoading(true);
      await categoryAPI.create({
        name: categoryForm.name,
        type: categoryForm.type,
        icon: categoryForm.icon || null,
        icon_color: categoryForm.icon_color || null,
      });

      setCategorySuccess(true);
      setCategoryForm({
        name: "",
        type: "expense",
        icon: "",
        icon_color: "#3b82f6",
      });

      // Refresh categories
      await fetchDropdownData();

      setTimeout(() => setCategorySuccess(false), 3000);
    } catch (err) {
      console.error('Error creating category:', err);
      setCategoryError(err.response?.data?.error || 'Failed to create category');
    } finally {
      setCategoryLoading(false);
    }
  };

  const handleAccountSubmit = async (e) => {
    e.preventDefault();
    setAccountError(null);
    setAccountSuccess(false);


    if (!accountForm.name.trim()) {
      setAccountError('Account name is required');
      return;
    }

    try {
      setAccountLoading(true);
      await accountAPI.create({
        name: accountForm.name,
        type: accountForm.type,
        balance: parseFloat(accountForm.balance) || 0,
      });

      setAccountSuccess(true);
      setAccountForm({
        name: "",
        type: "bank",
        balance: "0",
      });

      // Refresh accounts
      await fetchDropdownData();

      setTimeout(() => setAccountSuccess(false), 3000);
    } catch (err) {
      console.error('Error creating account:', err);
      setAccountError(err.response?.data?.error || 'Failed to create account');
    } finally {
      setAccountLoading(false);
    }
  };

  const validateForm = () => {
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError('Please enter a valid amount');
      return false;
    }
    if (!formData.category_id) {
      setError('Please select a category');
      return false;
    }
    if (!formData.account_id) {
      setError('Please select an account');
      return false;
    }
    if (!formData.transaction_date) {
      setError('Please select a date');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      // Combine date and time
      const dateTime = `${formData.transaction_date}T${formData.transaction_time || '00:00'}:00`;

      const transactionData = {
        amount: parseFloat(formData.amount),
        description: formData.description || null,
        transaction_date: dateTime,
        category_id: formData.category_id,
        account_id: formData.account_id,
        type: formData.type,
      };

      await transactionAPI.create(transactionData);
      
      setSuccess(true);
      // Reset form
      setFormData({
        amount: "",
        description: "",
        transaction_date: new Date().toISOString().split('T')[0],
        transaction_time: new Date().toTimeString().slice(0, 5),
        category_id: "",
        account_id: "",
        type: "expense",
      });

      // Redirect after 1.5 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      console.error('Error creating transaction:', err);
      setError(err.message || 'Failed to create transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Category Creation Form */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Category</CardTitle>
        </CardHeader>
        <CardContent>
          {categoryError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {categoryError}
            </div>
          )}

          {categorySuccess && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              Category created successfully!
            </div>
          )}

          <form onSubmit={handleCategorySubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category_name">Category Name *</Label>
                <Input
                  id="category_name"
                  name="name"
                  placeholder="e.g., Groceries, Salary"
                  value={categoryForm.name}
                  onChange={handleCategoryFormChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category_type">Type *</Label>
                <select
                  id="category_type"
                  name="type"
                  value={categoryForm.type}
                  onChange={handleCategoryFormChange}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                  required
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category_icon">Icon (Optional)</Label>
                <Input
                  id="category_icon"
                  name="icon"
                  placeholder="e.g., 🛒, 💰"
                  value={categoryForm.icon}
                  onChange={handleCategoryFormChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category_icon_color">Icon Color (Optional)</Label>
                <Input
                  id="category_icon_color"
                  name="icon_color"
                  type="color"
                  value={categoryForm.icon_color}
                  onChange={handleCategoryFormChange}
                />
              </div>
            </div>

            <Button type="submit" disabled={categoryLoading}>
              {categoryLoading ? 'Creating...' : 'Create Category'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Account Creation Form */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Account</CardTitle>
        </CardHeader>
        <CardContent>
          {accountError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {accountError}
            </div>
          )}

          {accountSuccess && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              Account created successfully!
            </div>
          )}

          <form onSubmit={handleAccountSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="account_name">Account Name *</Label>
                <Input
                  id="account_name"
                  name="name"
                  placeholder="e.g., Main Bank, Cash Wallet"
                  value={accountForm.name}
                  onChange={handleAccountFormChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="account_type">Type *</Label>
                <select
                  id="account_type"
                  name="type"
                  value={accountForm.type}
                  onChange={handleAccountFormChange}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                  required
                >
                  <option value="bank">Bank Account</option>
                  <option value="debit_card">Debit Card</option>
                  <option value="cash">Cash</option>
                  <option value="mobile">Mobile Money</option>
                  <option value="savings">Savings Account</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="account_balance">Initial Balance (₦)</Label>
                <Input
                  id="account_balance"
                  name="balance"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={accountForm.balance}
                  onChange={handleAccountFormChange}
                />
              </div>
            </div>

            <Button type="submit" disabled={accountLoading}>
              {accountLoading ? 'Creating...' : 'Create Account'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Transaction Creation Form */}
      <Card>
        <CardHeader>
          <CardTitle>Add Transaction</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              Transaction created successfully! Redirecting...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="type">Transaction Type *</Label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₦) *</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                name="description"
                placeholder="Optional description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="transaction_date">Date *</Label>
                <Input
                  id="transaction_date"
                  name="transaction_date"
                  type="date"
                  value={formData.transaction_date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="transaction_time">Time</Label>
                <Input
                  id="transaction_time"
                  name="transaction_time"
                  type="time"
                  value={formData.transaction_time}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category_id">Category *</Label>
              <select
                id="category_id"
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                required
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="account_id">Account *</Label>
              <select
                id="account_id"
                name="account_id"
                value={formData.account_id}
                onChange={handleChange}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
                required
              >
                <option value="">Select an account</option>
                {accounts.map(acc => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name} ({acc.type})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/dashboard')}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create Transaction'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Expense;
