import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from "recharts";
import Analyticsui1 from "@/ui/Analyticsui1";
import { DatePickerDemo } from "@/components/ui/DatePickerDemo";
import LendendLayout from "@/ui/LendendLayout";
import Legend from "@/ui/Legend";
import Options from "@/ui/Options";
import { analyticsAPI } from "@/api/services";
import { addDays, format } from "date-fns";

function Achievements() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().getFullYear(), 0, 1),
    to: new Date()
  });
  const [selectedCategory, setSelectedCategory] = useState("All categories");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const params = {
          startDate: dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : undefined,
          endDate: dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : undefined,
          category: selectedCategory
        };
        const response = await analyticsAPI.getAchievements(params);
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch achievements:", error);
      } finally {
        setLoading(false);
      }
    };

    if (dateRange?.from) {
      fetchData();
    }
  }, [dateRange, selectedCategory]);

  return (
    <div className="bg-white rounded-lg shadow-md grid col-start-1 col-end-2 row-start-2 row-end-4">
      <Analyticsui1 title="Achievement Limits">
        <DatePickerDemo date={dateRange} setDate={setDateRange} />
      </Analyticsui1>
      <LendendLayout className="justify-between">
        <div className="flex gap-3">
          <Legend title="Limits" className="bg-[#bae3e5]" />
          <Legend title="Expenses" className="bg-[#22c55e]" />
          <Legend title="Overlimits" className="bg-[#ef4444]" />
        </div>
        <Options 
          options={["All categories", "Food", "Transport", "Shopping", "Entertainment", "Health", "Others"]} 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        />
      </LendendLayout>
      <ResponsiveContainer width="100%" height={350}>
        {loading ? (
          <div className="flex items-center justify-center h-full">Loading...</div>
        ) : data && data.length > 0 ? (
          <BarChart
            width={500}
            height={300}
            data={data}
            margin={{
              top: 40,
              right: 10,
              left: 2,
              bottom: 5,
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

            <Bar dataKey="expense" fill="#4fd13d" radius={[10, 10, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={Number(entry.expense) > Number(entry.limit) ? "#ef4444" : "#22c55e"}
                />
              ))}
            </Bar>
            <Bar dataKey="limit" fill="#bae3e5" radius={[10, 10, 0, 0]} />
          </BarChart>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            No data available for the selected period
          </div>
        )}
      </ResponsiveContainer>
    </div>
  );
}

export default Achievements;
