import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { leaveTrends } from "../../assets/assests";

const LeaveTrends = () => {
  return (
    <section className="dashboard-card">
      <div className="dashboard-card-header">
        <h2 className="dashboard-card-title">
          Leave Trends
        </h2>

        <select className="dashboard-select" defaultValue="6">
          <option value="6">Last 6 Months</option>
          <option value="12">Last 12 Months</option>
        </select>
      </div>

      <div className="leave-trends-grid">
        {leaveTrends.map((leave) => {
          const isPositive = leave.change >= 0;

          return (
            <div
              key={leave.title}
              className="leave-trend-card"
            >
              <div className={`leave-trend-circle ${leave.color}`}>
                {leave.percentage}%
              </div>

              <div className="leave-trend-content">
                <h3>{leave.title}</h3>

                <p>{leave.days} days</p>

                <span
                  className={
                    isPositive
                      ? "leave-trend-change positive"
                      : "leave-trend-change negative"
                  }
                >
                  {isPositive ? (
                    <ArrowUpRight size={12} />
                  ) : (
                    <ArrowDownRight size={12} />
                  )}

                  {Math.abs(leave.change)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  )
}

export default LeaveTrends
