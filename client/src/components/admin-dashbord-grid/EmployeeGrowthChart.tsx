import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";


type GrowthData = {
  month: string;
  employees: number;
};

const growthData: GrowthData[] = [
  { month: "Jan", employees: 390 },
  { month: "Feb", employees: 420 },
  { month: "Mar", employees: 455 },
  { month: "Apr", employees: 395 },
  { month: "May", employees: 465 },
  { month: "Jun", employees: 400 },
];

const EmployeeGrowthChart = () => {
  return (
    <section className="dashboard-card">
      <div className="dashboard-card-header">
        <h2 className="dashboard-card-title">
          Employee Growth Rate
        </h2>

        <select className="dashboard-select" defaultValue="6">
          <option value="6">Last 6 Months</option>
          <option value="12">Last 12 Months</option>
        </select>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={growthData}
            margin={{
              top: 12,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid
              stroke="#e5e7eb"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#6b7280" }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10, fill: "#6b7280" }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "12px",
              }}
              formatter={(value) => [`${value} employees`, "Employees"]}
            />

            <Line
              type="monotone"
              dataKey="employees"
              name="Employees"
              stroke="#e6654e"
              strokeWidth={2}
              dot={{
                r: 3,
                fill: "#e6654e",
                strokeWidth: 0,
              }}
              activeDot={{
                r: 5,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default EmployeeGrowthChart
