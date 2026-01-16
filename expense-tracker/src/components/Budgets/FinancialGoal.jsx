import { useState, useEffect } from "react";
import { FaBitcoin, FaEllipsisVertical } from "react-icons/fa6";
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
import { goalAPI } from "@/api/services";

function FinancialGoal() {
  const [goals, setGoals] = useState([]);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form state for adding new goal
  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [targetDate, setTargetDate] = useState("");
  
  // Contribution state
  const [contributionOpen, setContributionOpen] = useState(false);
  const [contributionAmount, setContributionAmount] = useState("");

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await goalAPI.getAll();
      setGoals(response.data || []);
    } catch (err) {
      console.error('Error fetching goals:', err);
      setError(err.message || 'Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGoal = async () => {
    if (!name.trim() || !targetAmount || parseFloat(targetAmount) <= 0) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const goalData = {
        name: name.trim(),
        target_amount: parseFloat(targetAmount),
        target_date: targetDate || null,
      };

      await goalAPI.create(goalData);
      
      // Reset form and refresh goals
      setName("");
      setTargetAmount("");
      setTargetDate("");
      setAddOpen(false);
      fetchGoals();
    } catch (err) {
      console.error('Error creating goal:', err);
      alert(err.message || 'Failed to create goal');
    }
  };

  const handleAddContribution = async () => {
    if (!selectedGoal || !contributionAmount || parseFloat(contributionAmount) <= 0) {
      alert('Please enter a valid contribution amount');
      return;
    }

    try {
      await goalAPI.addContribution(selectedGoal.id, parseFloat(contributionAmount));
      
      // Reset and refresh
      setContributionAmount("");
      setContributionOpen(false);
      setSelectedGoal(null);
      fetchGoals();
    } catch (err) {
      console.error('Error adding contribution:', err);
      alert(err.message || 'Failed to add contribution');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateProgress = (current, target) => {
    if (!target) return 0;
    return Math.min(Math.round((current / target) * 100), 100);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No deadline';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="bg-white shadow-md p-4 rounded-lg col-start-2 col-end-2 row-span-3">
        <h1 className="font-bold text-lg mb-2">Financial Goals</h1>
        <div className="animate-pulse space-y-3">
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md p-4 rounded-lg col-start-2 col-end-2 row-span-3">
      <h1 className="font-bold text-lg mb-2">Financial Goals</h1>

      {error && (
        <div className="text-red-500 text-sm mb-3">{error}</div>
      )}

      {/* Display Goals */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {goals.map((goal) => {
          const progress = calculateProgress(goal.current_amount, goal.target_amount);
          
          return (
            <div
              key={goal.id}
              className="border border-purple-300 rounded-md w-full cursor-pointer hover:shadow transition"
              onClick={() => {
                setSelectedGoal(goal);
                setContributionOpen(true);
              }}
            >
              <div className="bg-purple-100 rounded-t-md">
                <div className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-2">
                    <div className="border border-gray-300 rounded-full h-8 w-8 flex items-center justify-center bg-white">
                      <FaBitcoin className="text-purple-500" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800">{goal.name}</span>
                      <span className="text-xs text-gray-600">
                        Target: {formatCurrency(goal.target_amount)}
                      </span>
                    </div>
                  </div>
                  <FaEllipsisVertical className="text-gray-500" />
                </div>
              </div>

              <div className="flex justify-between p-3 items-center">
                <div className="flex flex-col text-sm text-gray-600">
                  <span>Collected: {formatCurrency(goal.current_amount || 0)}</span>
                  <span>Goal: {formatCurrency(goal.target_amount)}</span>
                  <span>Finish: {formatDate(goal.target_date)}</span>
                </div>

                <div className="relative w-16 h-16 rounded-full flex items-center justify-center bg-gray-200">
                  <div 
                    className="absolute w-full h-full rounded-full"
                    style={{
                      background: `conic-gradient(rgb(168, 85, 247) ${progress}%, rgb(229, 231, 235) 0%)`
                    }}
                  />
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center shadow">
                    <span className="text-xs font-bold text-gray-700">{progress}%</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {goals.length === 0 && !error && (
          <div className="text-center text-gray-500 py-8">
            <p>No financial goals yet</p>
            <p className="text-sm">Create your first goal below</p>
          </div>
        )}
      </div>

      {/* Add New Goal Button */}
      <div className="flex items-center justify-center mt-6">
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button className="w-32">Add a Goal</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Financial Goal</DialogTitle>
            </DialogHeader>

            <Card>
              <CardContent className="space-y-3 mt-3">
                <div className="space-y-1">
                  <Label htmlFor="goal-name">Goal Name *</Label>
                  <Input
                    id="goal-name"
                    placeholder="e.g., New Car, Vacation"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="target-amount">Target Amount (₦) *</Label>
                  <Input
                    id="target-amount"
                    type="number"
                    placeholder="44000"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="target-date">Target Date (Optional)</Label>
                  <Input
                    id="target-date"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <DialogFooter>
              <Button variant="outline" onClick={() => setAddOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddGoal}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Contribution Dialog */}
      {selectedGoal && (
        <Dialog open={contributionOpen} onOpenChange={setContributionOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{selectedGoal.name}</DialogTitle>
            </DialogHeader>
            <Card>
              <CardContent className="space-y-2 mt-3">
                <p>Collected: {formatCurrency(selectedGoal.current_amount || 0)}</p>
                <p>Goal: {formatCurrency(selectedGoal.target_amount)}</p>
                <p>Finish: {formatDate(selectedGoal.target_date)}</p>
                <p className="font-semibold">
                  Progress: {calculateProgress(selectedGoal.current_amount, selectedGoal.target_amount)}%
                </p>
                
                <div className="pt-3 space-y-2">
                  <Label htmlFor="contribution">Add Contribution (₦)</Label>
                  <Input
                    id="contribution"
                    type="number"
                    placeholder="Enter amount"
                    value={contributionAmount}
                    onChange={(e) => setContributionAmount(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
            <DialogFooter>
              <Button variant="secondary" onClick={() => {
                setContributionOpen(false);
                setSelectedGoal(null);
                setContributionAmount("");
              }}>
                Close
              </Button>
              <Button onClick={handleAddContribution}>
                Add Contribution
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

export default FinancialGoal;
