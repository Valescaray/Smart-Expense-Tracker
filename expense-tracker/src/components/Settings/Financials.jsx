import SettingInfo from "../../ui/SettingInfo";
import Info from "../../ui/Info";
import { PiGreaterThanLight } from "react-icons/pi";
import { Switch } from "@/components/ui/switch";

function financials() {
  return (
    <div className="border-[0.5px] shadow-md bg-white rounded-lg  row-start-2 col-start-2  col-span-[0.5fr] row-span-3">
      <div className="p-4">
        <SettingInfo className="flex justify-between items-center">
          <h1>Financial Settings</h1>
        </SettingInfo>
        <div className="flex flex-col justify-start flex-1 h-full">
          <Info
            title="Country:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <select className="border rounded px-2 py-1 text-sm">
              <option>Nigeria</option>
              <option>Ghana</option>
              <option>USA</option>
            </select>
          </Info>

          {/* Month Start */}
          <Info
            title="Language:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <select className="border rounded px-2 py-1 text-sm">
              <option>English</option>
              <option>German</option>
              <option>French</option>
            </select>
          </Info>

          {/* Currency */}
          <Info
            title="Notification:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <Switch /> {/* Toggle ON/OFF */}
          </Info>

          {/* THEME */}
          <Info
            title="Theme:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <select className="border rounded px-2 py-1 text-sm">
              <option>Light</option>
              <option>Dark</option>
            </select>
          </Info>

          {/* Export all transactions */}
          <Info
            title="Login:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-gray-500 text-lg cursor-pointer" />
          </Info>

          {/* Import all transactions */}
          <Info
            title="Password:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-gray-500 text-lg cursor-pointer" />
          </Info>

          {/* Data Backup */}
          <Info
            title="Touch ID/ Face ID:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <Switch /> {/* Toggle ON/OFF */}
          </Info>
        </div>
      </div>
    </div>
  );
}

export default financials;
