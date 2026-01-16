import { Outlet } from "react-router-dom";
import DashHeader from "./DashHeader";
import SideBar from "./SideBar";

function AppLayout() {
  return (
    <div className="grid grid-cols-[170px_6fr] grid-rows-[auto_1fr] gap-0 min-h-0">
      <DashHeader />
      <SideBar />
      <div className="grid col-start-2 col-end-4 row-start-2 row-end-3 overflow-y-auto bg-gray-100  ">
        <Outlet />
      </div>
    </div>
  );
}

export default AppLayout;
