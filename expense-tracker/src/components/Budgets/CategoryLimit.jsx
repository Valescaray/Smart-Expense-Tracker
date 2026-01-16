import { useState, useEffect, useMemo } from "react";
import apiClient from "../../api/client";
import Budget from "../../ui/Budget";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

// Icons import (reused from PersonalCategories to avoid duplication if utility not available)
import { GiComb } from "react-icons/gi";
import { FaUserGraduate, FaBitcoin, FaBagShopping, FaBook, FaHotel } from "react-icons/fa6";
import { MdOutlineLiveTv, MdLocalGroceryStore, MdRestaurant } from "react-icons/md";
import { LuToyBrick } from "react-icons/lu";
import { RiMovieFill, RiCarFill } from "react-icons/ri";
import { TbTruckDelivery, TbHealthRecognition } from "react-icons/tb";
import { IoGameController, IoConstruct } from "react-icons/io5";

const ICON_MAP = {
  "GiComb": GiComb,
  "FaUserGraduate": FaUserGraduate,
  "MdOutlineLiveTv": MdOutlineLiveTv,
  "FaBitcoin": FaBitcoin,
  "LuToyBrick": LuToyBrick,
  "FaBagShopping": FaBagShopping,
  "FaBook": FaBook,
  "FaHotel": FaHotel,
  "RiMovieFill": RiMovieFill,
  "TbTruckDelivery": TbTruckDelivery,
  "MdLocalGroceryStore": MdLocalGroceryStore,
  "MdRestaurant": MdRestaurant,
  "RiCarFill": RiCarFill,
  "TbHealthRecognition": TbHealthRecognition,
  "IoGameController": IoGameController,
  "IoConstruct": IoConstruct
};

function CategoryLimit() {
  const [selectedLimit, setSelectedLimit] = useState(null);
  const [limits, setLimits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [activeBudget, setActiveBudget] = useState(null);
  
  // Add Limit Form State
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newLimitBudget, setNewLimitBudget] = useState("");
  const [newLimitCategory, setNewLimitCategory] = useState("");
  const [newLimitAmount, setNewLimitAmount] = useState("");

  // Adjust Limit / Expense State
  const [adjustAmount, setAdjustAmount] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseDescription, setExpenseDescription] = useState(""); // Not used in backend yet as strictly requested 'add_expense' to limit

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (activeBudget) {
      fetchLimits(activeBudget.id);
    }
  }, [activeBudget]);

  const fetchInitialData = async () => {
    try {
      const [catsRes, budgetsRes] = await Promise.all([
        apiClient.get("/api/categories"),
        apiClient.get("/api/budgets"),
      ]);
      
      setCategories(catsRes.data);
      setBudgets(budgetsRes.data);

      // Set active budget to current or first one
      if (budgetsRes.data.length > 0) {
        // Try to find current active
        const current = budgetsRes.data.find(b => {
           const now = new Date();
           return new Date(b.start_date) <= now && new Date(b.end_date) >= now;
        });
        setActiveBudget(current || budgetsRes.data[0]);
        setNewLimitBudget((current || budgetsRes.data[0]).id);
      }
    } catch (error) {
      console.error("Error fetching initial data:", error);
    }
  };

  const fetchLimits = async (budgetId) => {
    try {
      const response = await apiClient.get(`/api/budgets/${budgetId}/category-limits`);
      // Transform response to match UI needs
      const transformedLimits = response.data.map(limit => ({
        id: limit.id,
        category_id: limit.category_id,
        budget_id: limit.budget_id,
        img: limit.icon, // icon string name
        icon_color: limit.icon_color,
        name: limit.category_name,
        spent: Number(limit.spent_amount),
        limit: Number(limit.limit_amount),
        left: Number(limit.limit_amount) - Number(limit.spent_amount),
        // Calculate progress styles dynamically if needed, or use defaults
        progressBg: getProgressColor(Number(limit.spent_amount), Number(limit.limit_amount)),
        cardBg: "bg-gray-50", // Default or map from category
        progressClass: getTypeProgressWidth(Number(limit.spent_amount), Number(limit.limit_amount))
      }));
      setLimits(transformedLimits);
    } catch (error) {
      console.error("Error fetching limits:", error);
    }
  };

  const getProgressColor = (spent, limit) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 100) return "bg-red-500";
    if (percentage >= 75) return "bg-orange-400";
    if (percentage >= 50) return "bg-yellow-400";
    return "bg-green-500";
  };

  const getTypeProgressWidth = (spent, limit) => {
      // rough mapping to tailwind widths or just use inline style which Budget component supports via progress prop?
      // The Budget component uses `progress` prop as a class `w-40`.
      // We might need to adjust Budget component to accept percentage width or just pass percentage to style.
      // For now, let's keep it simple or send a calculated class?
      // Actually, looking at Budget.jsx usage in previous code, it expects a class like "w-40".
      // This is static. We should ideally pass percentage.
      // But let's leave it as is for visual compatibility with existing mocked design if possible?
      // No, dynamic is better.
      return "w-full"; // We will fix CSS in Budget component or inline style in this logic
  };

  const handleAddLimit = async () => {
    if (!newLimitBudget || !newLimitCategory || !newLimitAmount) return;
    try {
      await apiClient.post(`/api/budgets/${newLimitBudget}/category-limits`, {
        category_id: newLimitCategory,
        limit_amount: Number(newLimitAmount)
      });
      setIsAddOpen(false);
      setNewLimitAmount("");
      setNewLimitCategory("");
      // Refresh limits if we added to the currently active budget
      if (newLimitBudget === activeBudget?.id) {
        fetchLimits(activeBudget.id);
      }
    } catch (error) {
      console.error("Error adding limit:", error);
      // Handle duplicates or errors
    }
  };

  const handleAdjustLimit = async () => {
    if (!selectedLimit || !adjustAmount) return;
    try {
      await apiClient.patch(`/api/category-limits/${selectedLimit.id}`, {
        limit_amount: Number(adjustAmount)
      });
      // Refresh
      fetchLimits(activeBudget.id);
      setSelectedLimit(null); // Close modal or update local state
      setAdjustAmount("");
    } catch (error) {
      console.error("Error adjusting limit:", error);
    }
  };

  const handleAddExpense = async () => {
    if (!selectedLimit || !expenseAmount) return;
    try {
        // NOTE: Standard flow would be creating a Transaction.
        // But requested flow is "add expense button... adjust spent_amount in table".
        // We implemented special backend support for 'add_expense' in body.
        await apiClient.patch(`/api/category-limits/${selectedLimit.id}`, {
            add_expense: Number(expenseAmount)
        });
        fetchLimits(activeBudget.id);
        setSelectedLimit(null);
        setExpenseAmount("");
    } catch (error) {
        console.error("Error adding expense:", error);
    }
  };

  const currency = (value) => `₦${Number(value).toLocaleString()}`;

  const renderIcon = (iconName, colorClass) => {
    const IconComponent = ICON_MAP[iconName] || FaBagShopping;
    return <IconComponent className={`h-6 w-6 ${colorClass}`} />; // Added sizing
  };

  // Reused render for Budget Icon inside Card (Budget.jsx likely renders img, we pass component or handle it)
  // Budget.jsx expects `img` as string src usually.
  // We might need to modify Budget.jsx to accept a React Node or we render it wrapper.
  // Looking at lines 163 in original file: <img src={selectedBudget.img} ... />
  // We should pass the icon component or refactor Budget.jsx. 
  // For now, let's pass null to img and try to pass a computed 'iconNode' if Budget supports it?
  // Or just modify Budget.jsx?
  // Let's modify Budget.jsx later if needed. Use a default image if not.
  // Actually, let's wrap the icon in a data URI or just modify the usage in the render loop below to NOT use Budget component if it's too rigid, 
  // OR, better, let's assume Budget.jsx is just a display component.
  // Wait, line 113: <Budget img={b.img} ... />
  // I will check Budget.jsx content if possible, but I don't want to burn steps.
  // I will assume I can pass the icon string and handle rendering there OR I will just replace <Budget /> with inline JSX if it's simple enough.
  // Original Budget component seems to have specific styling.
  // Let's try to keep it.
  
  return (
    <div className="bg-white shadow-md grid col-start-2 col-end-3 row-span-1 p-4 w-full h-auto">
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-gray-800">
            Limits for {activeBudget?.name || "Categories"}
          </h1>

          {/* View All Trigger - Showing All Limits of Active Budget */}
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-green-400 underline hover:text-green-500 transition-colors">
                View All
              </button>
            </DialogTrigger>

            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>All Limits ({activeBudget?.name})</DialogTitle>
              </DialogHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
                  {limits.map((l) => (
                    <div key={l.id} className="p-3 rounded-md border flex justify-between items-center">
                        <div className="flex items-center gap-2">
                             {renderIcon(l.img, l.icon_color)}
                             <span>{l.name}</span>
                        </div>
                        <span className="font-semibold">{currency(l.limit)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <DialogFooter className="justify-end">
                <Button variant="secondary">Close</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Budget Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {limits.length === 0 && (
             <div className="col-span-full text-center text-gray-400 py-8">
                No limits set for this budget. Add one below.
             </div>
          )}
          {limits.map((b) => (
            <div
              key={b.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedLimit(b)}
              className="cursor-pointer transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 rounded-lg"
            >
              {/* Inline implementation of Budget Card to ensure Icon working */}
              <div className={`p-4 rounded-xl ${b.cardBg || 'bg-gray-100'} flex flex-col gap-3 shadow-sm`}>
                  <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-full shadow-sm">
                          {renderIcon(b.img, b.icon_color)}
                      </div>
                      <h3 className="font-semibold text-gray-700">{b.name}</h3>
                  </div>
                  <div className="space-y-1">
                      <div className="flex justify-between text-xs text-gray-500">
                          <span>Spent: {currency(b.spent)}</span>
                          <span>Left: {currency(b.left)}</span>
                      </div>
                      <div className="h-2 w-full bg-white rounded-full overflow-hidden">
                          <div 
                             className={`h-full ${b.progressBg || 'bg-green-500'}`} 
                             style={{ width: `${Math.min(100, (b.spent / b.limit) * 100)}%` }}
                          />
                      </div>
                      <div className="text-right text-xs font-medium text-gray-600">
                          Limit: {currency(b.limit)}
                      </div>
                  </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Limit Trigger & Modal */}
        <div className="flex justify-center mt-4">
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="w-32">Add Limit</Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Category Limit</DialogTitle>
              </DialogHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Budget</label>
                    <select 
                        className="w-full p-2 border rounded-md"
                        value={newLimitBudget}
                        onChange={(e) => setNewLimitBudget(e.target.value)}
                    >
                        <option value="">Select Budget</option>
                        {budgets.map(b => (
                            <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <select
                        className="w-full p-2 border rounded-md"
                        value={newLimitCategory}
                        onChange={(e) => setNewLimitCategory(e.target.value)}
                    >
                         <option value="">Select Category</option>
                         {categories.map(c => (
                             <option key={c.id} value={c.id}>{c.name}</option>
                         ))}
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Limit Amount</label>
                    <Input 
                        placeholder="Limit (₦)" 
                        type="number" 
                        value={newLimitAmount}
                        onChange={(e) => setNewLimitAmount(e.target.value)}
                    />
                </div>
              </CardContent>
              <DialogFooter className="justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button onClick={handleAddLimit}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Budget Detail Modal */}
        {selectedLimit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSelectedLimit(null)}
            />
            <div className="relative z-10 w-full max-w-lg">
              <Card className="overflow-hidden shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        {renderIcon(selectedLimit.img, selectedLimit.icon_color)}
                    </span>
                    <div className="flex flex-col">
                        <span>{selectedLimit.name}</span>
                        <span className="text-sm font-normal text-muted-foreground">{activeBudget?.name} Budget</span>
                    </div>
                  </CardTitle>
                  <CardDescription>
                    Detailed view of your budget progress
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-lg border p-3 bg-gray-50">
                      <div className="text-sm text-muted-foreground">Limit</div>
                      <div className="text-lg font-semibold truncate">
                        {currency(selectedLimit.limit)}
                      </div>
                    </div>
                    <div className="rounded-lg border p-3 bg-red-50">
                      <div className="text-sm text-muted-foreground">Spent</div>
                      <div className="text-lg font-semibold text-rose-600 truncate">
                        {currency(selectedLimit.spent)}
                      </div>
                    </div>
                    <div className="rounded-lg border p-3 bg-green-50">
                      <div className="text-sm text-muted-foreground">Left</div>
                      <div className="text-lg font-semibold text-emerald-600 truncate">
                        {currency(selectedLimit.left)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Progress
                      </span>
                      <span className="text-sm font-medium">
                        {Math.min(
                          100,
                          Math.round(
                            (selectedLimit.spent / selectedLimit.limit) * 100
                          )
                        )}
                        %
                      </span>
                    </div>
                    <div className="h-4 w-full rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className={`${selectedLimit.progressBg || 'bg-blue-500'} h-full transition-all duration-500`}
                        style={{
                          width: `${Math.min(
                            100,
                            (selectedLimit.spent / selectedLimit.limit) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Action Forms */}
                  <div className="mt-6 flex flex-col gap-4">
                      <div className="p-4 border rounded-lg space-y-3">
                          <h4 className="font-medium text-sm">Adjust Limit</h4>
                          <div className="flex gap-2">
                             <Input 
                                placeholder="New Limit" 
                                type="number" 
                                value={adjustAmount}
                                onChange={(e) => setAdjustAmount(e.target.value)}
                             />
                             <Button onClick={handleAdjustLimit} disabled={!adjustAmount}>Update</Button>
                          </div>
                      </div>

                      <div className="p-4 border rounded-lg space-y-3">
                          <h4 className="font-medium text-sm">Add Expense (Manual)</h4>
                          <div className="flex gap-2">
                             <Input 
                                placeholder="Amount" 
                                type="number" 
                                value={expenseAmount}
                                onChange={(e) => setExpenseAmount(e.target.value)}
                             />
                             <Button onClick={handleAddExpense} disabled={!expenseAmount}>Add</Button>
                          </div>
                          <p className="text-xs text-muted-foreground">
                              Adds to 'Spent' amount immediately.
                          </p>
                      </div>
                  </div>

                </CardContent>
                <CardFooter className="justify-center">
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={() => setSelectedLimit(null)}
                  >
                    Close
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoryLimit;

// import { useState } from "react";
// import Budget from "../../ui/Budget";
// import Button from "../../ui/Button";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";

// function CategoryLimit() {
//   const [addOpen, setAddOpen] = useState(false);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [category, setCategory] = useState("");
//   const [limit, setLimit] = useState("");
//   return (
//     <div className="bg-white shadow-md grid col-start-2 col-end-3 row-span-1 p-4 w-full h-auto">
//       <div className="flex flex-col gap-4">
//         <div className="flex items-center justify-between ">
//           <h1 className="font-bold">Limits for categories</h1>
//           <button
//             className="underline text-green-300"
//             onClick={() => setViewOpen(true)}
//           >
//             view all
//           </button>
//         </div>

//         <div className="grid grid-cols-2 gap-4">
//           <Budget
//             img="src\assets\pizza-slice-svgrepo-com.svg"
//             progress="w-40"
//             product="Products"
//             spent="₦3,000"
//             left="₦1,300"
//             pbg="bg-purple-400"
//             limit="₦5,000"
//             dbg="bg-blue-200"
//           />
//           <Budget
//             img="src\assets\key-svgrepo-com.svg"
//             progress="w-12"
//             product="Home"
//             spent="₦1,650"
//             left="₦1,200"
//             pbg="bg-pink-300"
//             limit="₦5,000"
//             dbg="bg-pink-100"
//           />
//           <Budget
//             img="src\assets\heart-pulse-svgrepo-com.svg"
//             progress="w-20"
//             product="Medicine"
//             spent="₦3,800"
//             left="₦350"
//             pbg="bg-green-500"
//             limit="₦2,000"
//             dbg="bg-green-100"
//           />
//         </div>

//         <div className="flex justify-center">
//           <Button className="w-32" onClick={() => setAddOpen(true)}>
//             Add to limit
//           </Button>
//         </div>

//         {addOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center">
//             <div
//               className="absolute inset-0 bg-black/50"
//               onClick={() => setAddOpen(false)}
//             />
//             <div className="relative z-10 w-full max-w-md px-4">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Add category limit</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-3">
//                   <Input
//                     placeholder="Category"
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                   />
//                   <Input
//                     placeholder="Limit (₦)"
//                     type="number"
//                     value={limit}
//                     onChange={(e) => setLimit(e.target.value)}
//                   />
//                 </CardContent>
//                 <CardFooter className="justify-end gap-2">
//                   <Button variant="outline" onClick={() => setAddOpen(false)}>
//                     Cancel
//                   </Button>
//                   <Button onClick={() => setAddOpen(false)}>Save</Button>
//                 </CardFooter>
//               </Card>
//             </div>
//           </div>
//         )}

//         {viewOpen && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center">
//             <div
//               className="absolute inset-0 bg-black/50"
//               onClick={() => setViewOpen(false)}
//             />
//             <div className="relative z-10 w-full max-w-2xl px-4">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>All limits</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                     <div className="p-3 rounded-md border">
//                       Products — ₦5,000
//                     </div>
//                     <div className="p-3 rounded-md border">Home — ₦5,000</div>
//                     <div className="p-3 rounded-md border">
//                       Medicine — ₦2,000
//                     </div>
//                   </div>
//                 </CardContent>
//                 <CardFooter className="justify-end">
//                   <Button
//                     variant="secondary"
//                     onClick={() => setViewOpen(false)}
//                   >
//                     Close
//                   </Button>
//                 </CardFooter>
//               </Card>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default CategoryLimit;
