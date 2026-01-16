import { useState, useEffect } from "react";
import apiClient from "../../api/client";
import Categories from "../../ui/Categories";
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
// import { toast } from "sonner"; // Assuming sonner is used for toasts, or console log if not

// Icons import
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

const AVAILABLE_ICONS = [
  { name: "GiComb", component: <GiComb />, color: "text-amber-900" },
  { name: "FaUserGraduate", component: <FaUserGraduate />, color: "text-blue-900" },
  { name: "MdOutlineLiveTv", component: <MdOutlineLiveTv />, color: "text-blue-300" },
  { name: "FaBitcoin", component: <FaBitcoin />, color: "text-green-400" },
  { name: "LuToyBrick", component: <LuToyBrick />, color: "text-red-400" },
  { name: "FaBagShopping", component: <FaBagShopping />, color: "text-blue-950" },
  { name: "FaBook", component: <FaBook />, color: "text-orange-300" },
  { name: "FaHotel", component: <FaHotel />, color: "text-blue-300" },
  { name: "RiMovieFill", component: <RiMovieFill />, color: "text-yellow-500" },
  { name: "TbTruckDelivery", component: <TbTruckDelivery />, color: "text-red-600" },
  { name: "MdLocalGroceryStore", component: <MdLocalGroceryStore />, color: "text-green-600" },
  { name: "MdRestaurant", component: <MdRestaurant />, color: "text-orange-500" },
  { name: "RiCarFill", component: <RiCarFill />, color: "text-blue-500" },
  { name: "TbHealthRecognition", component: <TbHealthRecognition />, color: "text-red-500" },
  { name: "IoGameController", component: <IoGameController />, color: "text-purple-500" },
  { name: "IoConstruct", component: <IoConstruct />, color: "text-gray-600" },
];

function PersonalCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  // New Category State
  const [newCategoryName, setNewCategoryName] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(AVAILABLE_ICONS[0]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await apiClient.get("/api/categories?type=expense");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!newCategoryName) return;

    try {
      const payload = {
        name: newCategoryName,
        type: "expense",
        icon: selectedIcon.name,
        icon_color: selectedIcon.color
      };

      const response = await apiClient.post("/api/categories", payload);
      setCategories([...categories, response.data]);
      setIsAddOpen(false);
      setNewCategoryName("");
      setSelectedIcon(AVAILABLE_ICONS[0]);
    } catch (error) {
      console.error("Error creating category:", error);
    }
  };

  const renderIcon = (iconName, colorClass) => {
    const IconComponent = ICON_MAP[iconName] || FaBagShopping;
    return <IconComponent className={colorClass} />;
  };

  
  const render = (iconName, colorClass) => {
    const IconComponent = ICON_MAP[iconName] || FaBagShopping;
    return <IconComponent className={colorClass} />;
  };

  return (
    <div className="bg-white shadow-md rounded-lg row-span-5 p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-bold text-lg">Personal Categories</h1>
        <Dialog>
          <DialogTrigger asChild>
            <button className="underline text-green-400 hover:text-green-500 text-sm">
              View all
            </button>
          </DialogTrigger>

          {/* View All Dialog */}
          <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>All Categories</DialogTitle>
            </DialogHeader>
            <Card>
              <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
                {categories.map((cat, index) => (
                  <div
                    key={cat.id || index}
                    className="flex items-center gap-2 p-3 border rounded-md hover:bg-gray-50 transition"
                  >
                    <div className="border border-gray-300 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                      {renderIcon(cat.icon, cat.icon_color)}
                    </div>
                    <span className="text-sm text-gray-700 truncate">{cat.name}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <DialogFooter>
              <Button variant="secondary">Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Categories Preview (Scrollable container) */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-2 mb-4">
        {loading ? (
          <p className="text-center text-gray-500 text-sm py-4">Loading...</p>
        ) : categories.length === 0 ? (
          <p className="text-center text-gray-500 text-sm py-4">No categories yet.</p>
        ) : (
          categories.slice(0, 6).map((cat, index) => (
            <Categories key={cat.id || index} label={cat.name}>
              <div className="border border-gray-300 rounded-full h-8 w-8 flex items-center justify-center bg-white">
                {render(cat.icon, cat.icon_color)}
              </div>
            </Categories>
          ))
        )}
      </div>

      {/* Add New Category */}
      <div className="flex items-center justify-center mt-auto pt-2">
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">Add to Category</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Category</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Category Name</label>
                <Input
                  placeholder="e.g. Shopping"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Icon</label>
                <div className="grid grid-cols-6 gap-2 border p-2 rounded-md h-32 overflow-y-auto">
                   {AVAILABLE_ICONS.map((icon, idx) => (
                     <button
                        key={idx}
                        onClick={() => setSelectedIcon(icon)}
                        className={`p-2 rounded-md flex items-center justify-center hover:bg-gray-100 transition ${selectedIcon.name === icon.name ? 'bg-primary/10 ring-2 ring-primary' : ''}`}
                        title={icon.name}
                     >
                       <div className={icon.color + " text-xl"}>
                         {icon.component}
                       </div>
                     </button>
                   ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              <Button onClick={handleSave} disabled={!newCategoryName}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default PersonalCategories;

// import { useState } from "react";
// import Categories from "../../ui/Categories";
// import { GiComb } from "react-icons/gi";
// import { FaUserGraduate } from "react-icons/fa6";
// import { MdOutlineLiveTv } from "react-icons/md";
// import { FaBitcoin } from "react-icons/fa6";
// import { LuToyBrick } from "react-icons/lu";
// import { FaBagShopping } from "react-icons/fa6";
// import { FaBook } from "react-icons/fa";
// import { FaHotel } from "react-icons/fa";
// import Button from "../../ui/Button";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { RiMovieFill } from "react-icons/ri";
// import { TbTruckDelivery } from "react-icons/tb";

// function PersonalCategories() {
//   const [addOpen, setAddOpen] = useState(false);
//   const [viewOpen, setViewOpen] = useState(false);
//   const [newCategory, setNewCategory] = useState("");
//   return (
//     <div className="bg-white shadow-md row-span-5 p-4">
//       <div className="flex items-center justify-between ">
//         <h1 className="font-bold">Personal Categories</h1>
//         <button
//           className="underline text-green-300"
//           onClick={() => setViewOpen(true)}
//         >
//           view all
//         </button>
//       </div>

//       <div className="mt-4">
//         <Categories label="Hairdresser's">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <GiComb className="text-amber-900" />
//           </div>
//         </Categories>

//         <Categories label="Learning">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <FaUserGraduate className="text-blue-900" />
//           </div>
//         </Categories>

//         <Categories label="Subscription">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <MdOutlineLiveTv className="text-blue-300" />
//           </div>
//         </Categories>

//         <Categories label="Cryptocurrency">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <FaBitcoin className="text-green-400" />
//           </div>
//         </Categories>

//         <Categories label="Toys for children">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <LuToyBrick className="text-red-400" />
//           </div>
//         </Categories>

//         <Categories label="Trips">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <FaBagShopping className="text-blue-950" />
//           </div>
//         </Categories>

//         <Categories label="Books">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <FaBook className="text-orange-300" />
//           </div>
//         </Categories>

//         <Categories label="Hotels">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <FaHotel className="text-blue-300" />
//           </div>
//         </Categories>

//         <Categories label="Movies">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <RiMovieFill className="text-yellow-500" />
//           </div>
//         </Categories>

//         <Categories label="Delivery">
//           <div className="border-[0.5px] border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
//             <TbTruckDelivery className="text-red-600" />
//           </div>
//         </Categories>
//       </div>

//       <Button className="w-80" onClick={() => setAddOpen(true)}>
//         Add to category{" "}
//       </Button>

//       {addOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div
//             className="absolute inset-0 bg-black/50"
//             onClick={() => setAddOpen(false)}
//           />
//           <div className="relative z-10 w-full max-w-md px-4">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Add category</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-3">
//                 <Input
//                   placeholder="Category name"
//                   value={newCategory}
//                   onChange={(e) => setNewCategory(e.target.value)}
//                 />
//               </CardContent>
//               <CardFooter className="justify-end gap-2">
//                 <Button variant="outline" onClick={() => setAddOpen(false)}>
//                   Cancel
//                 </Button>
//                 <Button onClick={() => setAddOpen(false)}>Save</Button>
//               </CardFooter>
//             </Card>
//           </div>
//         </div>
//       )}

//       {viewOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div
//             className="absolute inset-0 bg-black/50"
//             onClick={() => setViewOpen(false)}
//           />
//           <div className="relative z-10 w-full max-w-2xl px-4">
//             <Card>
//               <CardHeader>
//                 <CardTitle>All categories</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   {/* Reuse the same visual blocks for preview */}
//                   {/* Keeping static for now; wire real data later */}
//                   <div className="p-3 rounded-md border">Hairdresser</div>
//                   <div className="p-3 rounded-md border">Learning</div>
//                   <div className="p-3 rounded-md border">Subscription</div>
//                   <div className="p-3 rounded-md border">Cryptocurrency</div>
//                   <div className="p-3 rounded-md border">Toys for children</div>
//                   <div className="p-3 rounded-md border">Trips</div>
//                   <div className="p-3 rounded-md border">Books</div>
//                   <div className="p-3 rounded-md border">Hotels</div>
//                   <div className="p-3 rounded-md border">Movies</div>
//                   <div className="p-3 rounded-md border">Delivery</div>
//                 </div>
//               </CardContent>
//               <CardFooter className="justify-end">
//                 <Button variant="secondary" onClick={() => setViewOpen(false)}>
//                   Close
//                 </Button>
//               </CardFooter>
//             </Card>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default PersonalCategories;
