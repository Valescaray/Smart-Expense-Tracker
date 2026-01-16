import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from "recharts";
import Analyticsui1 from "@/ui/Analyticsui1";
import MetricChange from "@/ui/MetricChange";
import { DatePickerDemo } from "@/components/ui/DatePickerDemo";
import LendendLayout from "@/ui/LendendLayout";
import Legend from "@/ui/Legend";
import { analyticsAPI } from "@/api/services";
import { format } from "date-fns";

function Income() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().getFullYear(), 0, 1),
    to: new Date()
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const params = {
          startDate: dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : undefined,
          endDate: dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : undefined,
        };
        const response = await analyticsAPI.getIncomeSources(params);
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch income sources:", error);
      } finally {
        setLoading(false);
      }
    };

    if (dateRange?.from) {
      fetchData();
    }
  }, [dateRange]);

  return (
    <div className="bg-white rounded-lg shadow-md ">
      <Analyticsui1 title="Income">
        <DatePickerDemo date={dateRange} setDate={setDateRange} />
        <MetricChange />
      </Analyticsui1>

      <div className="grid grid-cols-[7fr_0.5fr] ">
        <ResponsiveContainer width="100%" height={300}>
          {loading ? (
             <div className="flex items-center justify-center h-full">Loading...</div>
          ) : data && data.length > 0 ? (
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0.5,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis type="category" dataKey="source" tick={false} />
            <YAxis
              type="number"
              domain={[0, "dataMax + 500"]}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Bar
              dataKey="expense"
              fill="#8884d8"
              activeBar={<Rectangle fill="pink" stroke="blue" />}
              radius={[5, 5, 0, 0]} // rounded right corners
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || "#8884d8"} />
              ))}
            </Bar>
          </BarChart>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
               No data available for the selected period
            </div>
          )}
        </ResponsiveContainer>
        <LendendLayout>
          <div className=" flex flex-col gap-6 overflow-y-auto max-h-[300px]">
            {data && data.map((entry, i) => (
               <Legend key={i} title={entry.source} className={`bg-[${entry.color || "#8884d8"}]`} />
            ))}
          </div>
        </LendendLayout>
      </div>
    </div>
  );
}

export default Income;
