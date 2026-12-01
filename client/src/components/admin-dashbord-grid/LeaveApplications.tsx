import { ArrowRight } from "lucide-react"
import { leaveApplications } from "../../assets/assests"

const LeaveApplications = () => {
  return (
    <section className="dashboard-card">
      <div className="dashboard-card-header">
        <h2 className="dashboard-card-title">
          Leave Application ({leaveApplications.length})
        </h2>

        <button
          type="button"
          className="dashboard-icon-button"
          aria-label="View all leave applications"
        >
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="leave-application-list">
        {leaveApplications.map((application) => (
          <div
            key={application.id}
            className="leave-application-item"
          >
            <img
              src={application.avatar}
              alt={application.name}
              className="employee-avatar"
            />

            <div className="leave-application-details">
              <h3>{application.name}</h3>

              <p>{application.department}</p>

              <span>
                Reason: {application.reason}
              </span>
            </div>

            <span
              className={`leave-status ${application.status.toLowerCase()}`}
            >
              {application.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default LeaveApplications
