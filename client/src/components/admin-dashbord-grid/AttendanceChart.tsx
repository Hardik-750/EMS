import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";


import { attendanceData } from "../../assets/assests";



const AttendanceChart = () => {
  return (
    <section className="dashboard-card">
      <div className="dashboard-card-header">
        <h2 className="dashboard-card-title">
          Attendance Summary
        </h2>

        <select className="dashboard-select" defaultValue="6">
          <option value="6">Last 6 Months</option>
          <option value="12">Last 12 Months</option>
        </select>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={attendanceData}
            margin={{
              top: 8,
              right: 5,
              left: -20,
              bottom: 0,
            }}
            barCategoryGap="25%"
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
            />

            <Bar
              dataKey="onTime"
              name="On Time Present"
              stackId="attendance"
              fill="#e6654e"
              radius={[0, 0, 4, 4]}
            />

            <Bar
              dataKey="late"
              name="Late Present"
              stackId="attendance"
              fill="#f5c84c"
            />

            <Bar
              dataKey="absent"
              name="Absent"
              stackId="attendance"
              fill="#f4dce3"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-legend">
        <span>
          <i className="legend-dot legend-present" />
          On Time Present
        </span>

        <span>
          <i className="legend-dot legend-late" />
          Late Present
        </span>

        <span>
          <i className="legend-dot legend-absent" />
          Absent
        </span>
      </div>
    </section>
  )
}

export default AttendanceChart
