/* eslint-disable react/prop-types */
import { FaEllipsisVertical } from "react-icons/fa6";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function Categories({ children, label }) {
  return (
    <div className="flex items-center justify-between p-3 border-[0.5px] border-gray-200 mb-3">
      <div className="flex items-center gap-3">
        {children}
        <h1>{label}</h1>
      </div>
      <Popover>
        <PopoverTrigger>
          <FaEllipsisVertical />
        </PopoverTrigger>
        <PopoverContent className="w-44">
          <div className="text-sm">
            <button className="w-full text-left py-1.5">Rename</button>
            <button className="w-full text-left py-1.5">Change icon</button>
            <button className="w-full text-left py-1.5 text-red-600">Delete</button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default Categories;
