import SettingInfo from "../../ui/SettingInfo";
import { FaEllipsisVertical } from "react-icons/fa6";
import Info from "../../ui/Info";
import { useAuth } from "@/contexts/AuthContext";

function Personal() {
  const { user } = useAuth();

  return (
    <div className="border-[0.5px] shadow-md bg-white rounded-lg col-start-1 col-end-3 row-start-1">
      <div className="p-4">
        <SettingInfo className="flex justify-between items-center">
          <h1>Personal Information</h1>
          <FaEllipsisVertical className="cursor-pointer" />
        </SettingInfo>

        <div className="flex items-center mt-3 gap-5 ">
          <img
            className="w-36 h-32 rounded-md shadow-lg object-cover"
            src={user?.profile_image_url || "https://i.pravatar.cc/150?img=5"}
            alt="profile pic"
          />
          <div className="flex flex-col justify-start">
            <Info
              title="Name/Surname"
              className="flex justify-between gap-60 pb-3 pt-3"
            >
              <h1 className="font-bold">{user?.display_name || "Not set"}</h1>
            </Info>
            <Info
              title="Phone Number"
              className="flex justify-between gap-60 pb-3 pt-3"
            >
              <h1 className="font-bold">{user?.phone_number || "Not set"}</h1>
            </Info>
            <Info
              title="Email"
              className="flex justify-between gap-60 pb-3 pt-3"
            >
              <h1 className="font-bold">{user?.email || "Not set"}</h1>
            </Info>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Personal;
