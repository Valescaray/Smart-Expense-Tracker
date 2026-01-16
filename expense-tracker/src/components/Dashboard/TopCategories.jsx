import { useState, useEffect } from "react";
import Analyticsui1 from "@/ui/Analyticsui1";
import MetricChange from "@/ui/MetricChange";
import { PieChart, Pie, ResponsiveContainer, Cell } from "recharts";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import Stats from "@/ui/Stats";
import Legend from "@/ui/Legend";
import LendendLayout from "@/ui/LendendLayout";
import { analyticsAPI } from "@/api/services";

const COLORS = [
  "#82ca9d",
  "#8884d8",
  "#ffc658",
  "#ff8042",
  "#0f5e9e",
  "#1e8ccc",
];

function TopCategories() {
  const [chartType, setChartType] = useState("pie");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTopCategories();
  }, []);

  const fetchTopCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await analyticsAPI.getTopCategories({ limit: 6 });
      const categories = response.data.data || [];
      
      // Transform data for charts
      const chartData = categories.map(cat => ({
        name: cat.category_name,
        value: parseFloat(cat.total_amount) || 0,
      }));
      
      setData(chartData);
    } catch (err) {
      console.error('Error fetching top categories:', err);
      setError(err.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate total
  const totalAmount = data.reduce((acc, item) => acc + item.value, 0);

  // Calculate percentages
  const dataWithPercentages = data.map(item => ({
    ...item,
    percentage: totalAmount > 0 ? ((item.value / totalAmount) * 100).toFixed(0) : 0,
  }));

  function handlePieChangeMetric() {
    setChartType("pie");
  }

  function handleBarChangeMetric() {
    setChartType("bar");
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-1 col-end-2 row-start-2 row-end-4">
        <Analyticsui1 title="Top expenses Categories">
          <MetricChange Bar={handleBarChangeMetric} Pie={handlePieChangeMetric} />
        </Analyticsui1>
        <div className="animate-pulse mt-4">
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 col-start-1 col-end-2 row-start-2 row-end-4">
        <Analyticsui1 title="Top expenses Categories">
          <MetricChange Bar={handleBarChangeMetric} Pie={handlePieChangeMetric} />
        </Analyticsui1>
        <div className="text-center py-8 text-gray-500">
          <p>{error || 'No expense data available'}</p>
          {error && (
            <button
              onClick={fetchTopCategories}
              className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 col-start-1 col-end-2 row-start-2 row-end-4">
      <Analyticsui1 title="Top expenses Categories">
        <MetricChange Bar={handleBarChangeMetric} Pie={handlePieChangeMetric} />
      </Analyticsui1>

      <>
        {chartType === "pie" ? (
          <>
            <div className="grid grid-cols-2 border-t border-black mt-3 pt-7">
              <div className="overflow-visible">
                <ResponsiveContainer width={200} height={200}>
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    {/* Center text for total */}
                    <text
                      x="50%"
                      y="50%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-lg font-bold"
                    >
                      {formatCurrency(totalAmount)}
                    </text>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {dataWithPercentages.map((item, index) => (
                  <Stats
                    key={item.name}
                    title={item.name}
                    amount={formatCurrency(item.value)}
                    percentage={`${item.percentage}%`}
                    className={`bg-[${COLORS[index % COLORS.length]}]`}
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-[7fr_0.5fr]">
            <ResponsiveContainer width="100%" height={300}>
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
                <XAxis type="category" tick={false} />
                <YAxis
                  type="number"
                  domain={[0, "dataMax + 500"]}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar
                  dataKey="value"
                  fill="#8884d8"
                  activeBar={<Rectangle fill="pink" stroke="blue" />}
                  radius={[5, 5, 0, 0]}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <LendendLayout>
              <div className="flex flex-col gap-6">
                {dataWithPercentages.map((item, index) => (
                  <Legend
                    key={item.name}
                    title={item.name}
                    className={`bg-[${COLORS[index % COLORS.length]}]`}
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                ))}
              </div>
            </LendendLayout>
          </div>
        )}
      </>
    </div>
  );
}

export default TopCategories;
