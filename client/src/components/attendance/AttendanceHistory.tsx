import { format } from "date-fns"
import { getWorkingHoursDisplay } from "../../assets/assests"

interface AttendanceHistoryProps {
  history: {
    date: string
    checkIn: string
    checkOut: string
    workingHours: number
    dayType: string
    status: string
  }[]
}

const AttendanceHistory = ({ history }: AttendanceHistoryProps) => {
  return (
    <div className="card overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="font-semibold text-slate-900">Recent Activity</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="table-morderm">
          <thead>
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Check In</th>
              <th className="px-6 py-4">Check Out</th>
              <th className="px-6 py-4">Working Hours</th>
              <th className="px-6 py-4">Day Type</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td className="text-center py-12 text-slate-400" colSpan={6}>
                  No attendance records found.
                </td>
              </tr>
            ) : ( 
              history.map((entry, index) => (
                
                <tr key={index}>
                  <td className="px-6 py-4">{format(new Date(entry.date), "MM/dd/yyyy")}</td>
                  <td className="px-6 py-4">{entry.checkIn ? format(new Date(entry.checkIn), "hh:mm a") : "-"}</td>
                  <td className="px-6 py-4">{entry.checkOut ? format(new Date(entry.checkOut), "hh:mm a") : "-"}</td>
                  <td className="px-6 py-4">{getWorkingHoursDisplay(entry)}</td>
                  <td className="px-6 py-4">{entry.dayType !== "-" ? <span className={`badge ${entry.dayType}`}>{entry.dayType}</span> : "-"}</td>
                  <td className="px-6 py-4">{entry.status}</td>
                </tr>
              )))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AttendanceHistory
