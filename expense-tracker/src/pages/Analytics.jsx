import Report from "../components/Analytics/Report";
import Achievements from "../components/Analytics/Achievements";
import Expenses from "../components/Analytics/Expenses";
import InExpense from "../components/Analytics/InExpense";
import SpendingChart from "../components/Analytics/SpendingCharts";
import Income from "../components/Analytics/Income";

function Analytics() {
  return (
    <div className="grid grid-cols-[0.5fr_1fr] grid-rows-[0.5fr_0.5fr_0.5fr_0.5fr_0.5fr] gap-2 p-3">
      <Report />
      <Expenses />
      <Achievements />
      <InExpense />
      <Income />
      <SpendingChart />
    </div>
  );
}

export default Analytics;
