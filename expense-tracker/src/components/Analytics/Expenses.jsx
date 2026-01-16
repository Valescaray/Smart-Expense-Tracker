import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Analyticsui1 from "@/ui/Analyticsui1";
import { DatePickerDemo } from "@/components/ui/DatePickerDemo";
import LendendLayout from "@/ui/LendendLayout";
import Legend from "@/ui/Legend";
import { analyticsAPI } from "@/api/services";
import { format } from "date-fns";

function Expenses() {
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
        const response = await analyticsAPI.getExpensesTrend(params);
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch expense trends:", error);
      } finally {
        setLoading(false);
      }
    };

    if (dateRange?.from) {
      fetchData();
    }
  }, [dateRange]);

  // Calculate stats for legend
  const maxExpense = data && data.length > 0 ? Math.max(...data.map(d => Number(d.expense))) : 0;
  const minExpense = data && data.length > 0 ? Math.min(...data.map(d => Number(d.expense))) : 0;

  return (
    <div className="bg-white rounded-lg shadow-md grid col-start-2 col-end-3 row-start-1 row-end-3">
      <Analyticsui1 title="Expenses">
         <DatePickerDemo date={dateRange} setDate={setDateRange} />
      </Analyticsui1>
      <LendendLayout className="justify-between">
        <div className="flex gap-3">
          <Legend title="Expenses" className="bg-[#82ca9d]" />
          <Legend title={`Max: ${maxExpense}`} className="bg-[#f3ef1d]" />
          <Legend title={`Min: ${minExpense}`} className="bg-[#dfddf1]" />
        </div>
      </LendendLayout>

      <ResponsiveContainer width="100%" height={350}>
        {loading ? (
             <div className="flex items-center justify-center h-full">Loading...</div>
        ) : data && data.length > 0 ? (
          <AreaChart
            width={500}
            height={200}
            data={data}
            margin={{
              top: 10,
              right: 25,
              left: 0,
              bottom: 10,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" interval={0} />
            <YAxis
              domain={[0, "dataMax + 500"]}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="expense"
              stroke="#82ca9d"
              fill="#82ca9d"
            />
          </AreaChart>
        ) : (
             <div className="flex items-center justify-center h-full text-gray-500">
            No data available for the selected period
          </div>
        )}
      </ResponsiveContainer>
    </div>
  );
}

export default Expenses;
