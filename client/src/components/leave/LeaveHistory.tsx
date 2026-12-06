import { useState } from "react"

interface LeaveHistoryProps {
  leaves: {
    date: string
    checkIn: string
    checkOut: string
    workingHours: number
    dayType: string
    status: string
  }[]
  isAdmin: boolean
  onUpdate: (leaveId: string, status: string) => void
}

const LeaveHistory = ({ leaves, isAdmin, onUpdate } : LeaveHistoryProps) => {
    const [processing, setProcessing] = useState<string | null>(null)

    const handleStatusUpdate = async (id: string, status: string) => {
        setProcessing(id)
    }
    return (
    <div className="card overflow-hidden">
          
          <div className="overflow-x-auto">
            <table className="table-morderm">
              <thead>
                <tr>
                    {isAdmin && <th>Employee</th>}
                  <th>Type</th>
                  <th>Dates</th>
                  <th>Reason</th>
                  <th>Status</th> 
                  {isAdmin && <th className="text-center">Action</th>}
                </tr>
              </thead>
              <tbody>
                {leaves.length === 0 ? (
                  <tr>
                    <td className="text-center py-12 text-slate-400" colSpan={isAdmin ? 6: 4}>
                      No leave <a href="http://"></a>pplications found.
                    </td>
                  </tr>
                ) : (
                  leaves.map((entry, index) => (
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

export default LeaveHistory
