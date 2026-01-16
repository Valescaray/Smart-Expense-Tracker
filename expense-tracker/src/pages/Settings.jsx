import Account from "../components/Settings/Account";
import Financials from "../components/Settings/financials";
import FollowUs from "../components/Settings/FollowUs";
import Personal from "../components/Settings/personal";
import Service from "../components/Settings/service";
import DeleteAccount from "../components/Settings/DeleteAccount";

function Settings() {
  return (
    <div className="grid grid-cols-[1fr_1fr_300px] grid-rows-[auto_auto_auto] p-3 gap-2">
      <Personal />
      <Service />
      <Financials />
      <Account />
      <FollowUs />
      <DeleteAccount />
    </div>
  );
}

export default Settings;
