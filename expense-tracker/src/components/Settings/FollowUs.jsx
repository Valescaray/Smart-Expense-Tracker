import SettingInfo from "../../ui/SettingInfo";
import Socials from "../../ui/Socials";
function FollowUs() {
  return (
    <div className="border-[0.5px] shadow-md bg-white rounded-lg col-start-3 col-end-4 row-span-[100px]">
      <div className="p-4">
        <SettingInfo className="flex justify-between items-center">
          <h1>Account Settings</h1>
        </SettingInfo>
        <div
          className="grid grid-rows-2 grid-cols-2 gap-4 flex-1 p-2
        "
        >
          <Socials title="Facebook" />
          <Socials title="Instagram" />
          <Socials title="Linkedin" />
          <Socials title="X" />
        </div>
      </div>
    </div>
  );
}

export default FollowUs;
