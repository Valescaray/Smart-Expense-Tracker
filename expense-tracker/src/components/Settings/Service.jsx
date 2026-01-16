import SettingInfo from "../../ui/SettingInfo";
import Info from "../../ui/Info";
import { PiGreaterThanLight } from "react-icons/pi";
function service() {
  return (
    <div className="border-[0.5px] shadow-md bg-white rounded-lg col-start-3 col-end-4 row-span-2">
      <div className="p-4 flex flex-col h-full">
        <SettingInfo>
          <h1>Service</h1>
        </SettingInfo>

        <div className="flex flex-col justify-start flex-1 h-full">
          <Info
            title="About:"
            className="flex justify-between gap-10 mb-4 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-sm" />
          </Info>
          <Info
            title="Terms & Conditions:"
            className="flex justify-between gap-10 mb-5 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-sm" />
          </Info>
          <Info
            title="Privacy Policy:"
            className="flex justify-between gap-10 mb-5 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-sm" />
          </Info>
          <Info
            title="FAQ:"
            className="flex justify-between gap-10 mb-5 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-sm" />
          </Info>
          <Info
            title="Refer a friend:"
            className="flex justify-between gap-10 mb-5 pb-3 pt-3"
          >
            <PiGreaterThanLight className="text-sm" />
          </Info>
        </div>
      </div>
    </div>
  );
}

export default service;
