import SettingInfo from "../../ui/SettingInfo";
import Info from "../../ui/Info";
import { PiGreaterThanLight } from "react-icons/pi";
import { Switch } from "@/components/ui/switch";
function Account() {
  return (
    <div className="border-[0.5px] shadow-md bg-white rounded-lg row-start-2 col-start-1 col-span-[0.5fr] row-span-3">
      <div className="p-4">
        <SettingInfo className="flex justify-between items-center">
          <h1>Account Settings</h1>
        </SettingInfo>
        <div className="flex flex-col justify-start flex-1 h-full">
          <Info
            title="Week Start:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <select className="border rounded px-2 py-1 text-sm">
              <option>Monday</option>
              <option>Sunday</option>
              <option>Saturday</option>
            </select>
          </Info>

          {/* Month Start */}
          <Info
            title="Month Start:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <select className="border rounded px-2 py-1 text-sm">
              <option>1st</option>
              <option>5th</option>
              <option>10th</option>
            </select>
          </Info>

          {/* Currency */}
          <Info
            title="Currency:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <select className="border rounded px-2 py-1 text-sm">
              <option>USD</option>
              <option>EUR</option>
              <option>NGN</option>
              <option>GBP</option>
            </select>
          </Info>

          {/* Export all transactions */}
          <Info
            title="Export All Transactions:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-gray-500 text-lg cursor-pointer" />
          </Info>

          {/* Import all transactions */}
          <Info
            title="Import All Transactions:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-gray-500 text-lg cursor-pointer" />
          </Info>

          {/* Linked bank accounts */}
          <Info
            title="Linked Bank Accounts:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-gray-500 text-lg cursor-pointer" />
          </Info>

          {/* Data Backup */}
          <Info
            title="Data Backup:"
            className="flex justify-between items-center mb-4 pb-3 pt-3"
          >
            <Switch /> {/* Toggle ON/OFF */}
          </Info>
        </div>
      </div>
    </div>
  );
}

export default Account;
