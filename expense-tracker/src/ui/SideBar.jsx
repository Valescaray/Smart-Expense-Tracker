import Logo from "./Logo";
import MainNav from "./MainNav";
function SideBar() {
  return (
    <div className="grid row-span-full bg-[#114212] shadow-2xl p-4 flex-col sticky top-0 h-screen overflow-y-auto ">
      <div className="flex-grow flex flex-col ">
        <span className="text-xl mt-8 ">
          <Logo />
        </span>
        <MainNav />
      </div>
    </div>
  );
}

export default SideBar;
