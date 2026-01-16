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

function InExpense() {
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
        const response = await analyticsAPI.getInExpenseTrend(params);
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch income vs expense:", error);
      } finally {
        setLoading(false);
      }
    };

    if (dateRange?.from) {
      fetchData();
    }
  }, [dateRange]);

  return (
    <div className="bg-white rounded-lg shadow-md grid col-start-2 col-end-3 row-start-3 row-end-5">
      <Analyticsui1 title="Expense & Income">
        <DatePickerDemo date={dateRange} setDate={setDateRange} />
      </Analyticsui1>
      <LendendLayout className="justify-end">
        <div className="flex justify-end gap-3">
          <Legend title="Expenses" className="bg-[#69b988cc]" />
          <Legend title="Income" className="bg-[#fec045cc]" />
        </div>
      </LendendLayout>
      <ResponsiveContainer width="100%" height={450}>
        {loading ? (
             <div className="flex items-center justify-center h-full">Loading...</div>
        ) : data && data.length > 0 ? (
          <AreaChart
            width={500}
            height={200}
            data={data}
            syncId="anyId"
            margin={{
              top: 5,
              right: 20,
              left: 10,
              bottom: 0,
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
              stroke="rgba(130, 202, 157, 0.8)" // softer stroke
              fill="rgba(130, 202, 157, 0.3)" // transparent background
              stackId="1"
            />

            {/* Income area */}
            <Area
              type="monotone"
              dataKey="income"
              stroke="rgba(255, 198, 88, 0.8)" // softer stroke
              fill="rgba(255, 198, 88, 0.1)" // transparent background
              stackId="1"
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

export default InExpense;
