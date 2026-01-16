/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Button from "./Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categoryAPI } from "@/api/services";

/* eslint-disable react/prop-types */
function TransactionsTable({ data, onCategoryAdded }) {
  const [newCategory, setNewCategory] = useState({
    name: "",
    type: "expense",
    icon: "",
    icon_color: "#3b82f6",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [openPopoverId, setOpenPopoverId] = useState(null);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.name.trim()) {
      setError("Category name is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      await categoryAPI.create({
        name: newCategory.name,
        type: newCategory.type,
        icon: newCategory.icon || null,
        icon_color: newCategory.icon_color || null,
      });

      setSuccess(true);
      setNewCategory({
        name: "",
        type: "expense",
        icon: "",
        icon_color: "#3b82f6",
      });

      // Call parent callback to refresh data
      if (onCategoryAdded) {
        onCategoryAdded();
      }

      setTimeout(() => {
        setSuccess(false);
        setOpenPopoverId(null);
      }, 2000);
    } catch (err) {
      console.error('Error creating category:', err);
      setError(err.response?.data?.error || 'Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCategory(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Amount</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Time</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Account</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item, index) => (
          <TableRow key={index}>
            <TableCell>₦{item.amount.toLocaleString()}</TableCell>
            <TableCell>{item.date}</TableCell>
            <TableCell>{item.time}</TableCell>
            <TableCell>
              {item.category && item.category !== 'Uncategorized' ? (
                <span>{item.category}</span>
              ) : (
                <Popover 
                  open={openPopoverId === index} 
                  onOpenChange={(open) => setOpenPopoverId(open ? index : null)}
                >
                  <PopoverTrigger asChild>
                    <Button className="p-2 text-center w-32 text-sm">
                      Add Category +
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                    <form onSubmit={handleAddCategory} className="space-y-3">
                      <h4 className="font-semibold text-sm">Create Category</h4>
                      
                      {error && (
                        <p className="text-sm text-red-600">{error}</p>
                      )}
                      
                      {success && (
                        <p className="text-sm text-green-600">Category created!</p>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="categoryName">Name *</Label>
                        <Input
                          id="categoryName"
                          name="name"
                          placeholder="e.g., Healthcare"
                          value={newCategory.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="categoryType">Type *</Label>
                        <select
                          id="categoryType"
                          name="type"
                          value={newCategory.type}
                          onChange={handleInputChange}
                          className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
                          required
                        >
                          <option value="expense">Expense</option>
                          <option value="income">Income</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="categoryIcon">Icon (Optional)</Label>
                        <Input
                          id="categoryIcon"
                          name="icon"
                          placeholder="e.g., 🏥"
                          value={newCategory.icon}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="categoryColor">Color</Label>
                        <Input
                          id="categoryColor"
                          name="icon_color"
                          type="color"
                          value={newCategory.icon_color}
                          onChange={handleInputChange}
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setNewCategory({
                              name: "",
                              type: "expense",
                              icon: "",
                              icon_color: "#3b82f6",
                            });
                            setError(null);
                            setOpenPopoverId(null);
                          }}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                          {loading ? 'Saving...' : 'Save'}
                        </Button>
                      </div>
                    </form>
                  </PopoverContent>
                </Popover>
              )}
            </TableCell>
            <TableCell>{item.account}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default TransactionsTable;
