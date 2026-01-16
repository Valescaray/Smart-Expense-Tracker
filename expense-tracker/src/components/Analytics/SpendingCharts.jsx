import { useState, useEffect } from "react";
import {
  ComposedChart,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  Bar,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Analyticsui1 from "@/ui/Analyticsui1";
import MetricChange from "@/ui/MetricChange";
import { DatePickerDemo } from "@/components/ui/DatePickerDemo";
import LendendLayout from "@/ui/LendendLayout";
import Legend from "@/ui/Legend";
import { analyticsAPI } from "@/api/services";
import { format } from "date-fns";

function SpendingCharts() {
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
        const response = await analyticsAPI.getSpendingAndSavings(params);
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch spending and savings:", error);
      } finally {
        setLoading(false);
      }
    };

    if (dateRange?.from) {
      fetchData();
    }
  }, [dateRange]);

  return (
    <div className="bg-white rounded-lg shadow-md grid col-start-1 col-end-3 row-start-5 row-end-6">
      <Analyticsui1 title="Spendings by account(with saving account balance)">
        <DatePickerDemo date={dateRange} setDate={setDateRange} />
        <MetricChange />
      </Analyticsui1>
      <div className="grid grid-cols-[7fr_0.5fr] ">
        <ResponsiveContainer width="100%" height={400}>
          {loading ? (
             <div className="flex items-center justify-center h-full">Loading...</div>
          ) : data && data.length > 0 ? (
            <ComposedChart
              data={data}
              margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" interval={0} />
              <YAxis
                domain={[0, "dataMax + 500"]}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip />

              {/* Area for savings trend */}
              <Area
                type="monotone"
                dataKey="savings"
                fill="#82ca9d"
                stroke="#82ca9d"
              />

              {/* Bars for payment methods */}
              <Bar
                dataKey="paymentCard"
                barSize={10}
                radius={[10, 10, 0, 0]}
                fill="#8884d8"
              />
              <Bar
                dataKey="onlineCard"
                barSize={10}
                radius={[10, 10, 0, 0]}
                fill="#22c55e"
              />
              <Bar
                dataKey="cash"
                barSize={10}
                radius={[10, 10, 0, 0]}
                fill="#ffc658"
              />
            </ComposedChart>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
               No data available for the selected period
            </div>
          )}
        </ResponsiveContainer>
        <LendendLayout className="items-center">
          <div className=" flex flex-col items-start gap-6">
            <Legend title="Savings" className="bg-[#82ca9d]" />
            <Legend title="PaymentCard" className="bg-[#8884d8]" />
            <Legend title="onlineCard" className="bg-[#22c55e]" />
            <Legend title="cash" className="bg-[#ffc658]" />
          </div>
        </LendendLayout>
      </div>
    </div>
  );
}

export default SpendingCharts;
