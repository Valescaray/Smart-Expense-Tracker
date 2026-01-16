/* eslint-disable react/prop-types */
import { TiChartBar } from "react-icons/ti";
import { GiPieChart } from "react-icons/gi";

function MetricChange({ Bar, Pie }) {
  return (
    <div className="flex justify-between gap-1 items-center">
      <div className="border-1 shadow-sm rounded-sm p-2 h-10 items-center hover:bg-yellow-500">
        <TiChartBar className="text-2xl text-center" onClick={Bar} />
      </div>
      <div className="border-1 shadow-sm rounded-sm p-2 h-10 items-center hover:bg-yellow-500">
        <GiPieChart className="text-2xl" onClick={Pie} />
      </div>
    </div>
  );
}

export default MetricChange;
