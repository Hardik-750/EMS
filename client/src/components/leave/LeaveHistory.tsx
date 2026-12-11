import { format } from "date-fns"
import { Check, Loader2, X } from "lucide-react"
import { useState } from "react"
import type { LeaveHistoryProps } from "../../assets/assests"

const LeaveHistory = ({ leaves, isAdmin, onUpdate } : LeaveHistoryProps) => {
    const [processing, setProcessing] = useState<string | null>(null)

    const handleStatusUpdate = async (id: string, status: string) => {
        setProcessing(id)
    }
    return (
    <div className="card overflow-hidden">
          
          <div className="overflow-x-auto">
            <table className="table-mordern w-full min-w-187.5 text-center">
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
                        {isAdmin && (
                            <td className="px-6 py-4">{entry.employee?.firstName}
                            {entry.employee?.lastName}
                          </td>
                        )}
                        <td>
                          <span className="badge bg-slate-100 text-slate-600">{entry.type}</span>
                        </td>
                        <td className='text-xs text-slate-500'>
                          {format(new Date(entry.startDate), "dd MMM yyyy")} - {format(new Date(entry.endDate), "dd MMM yyyy")}
                        </td>
                        <td className="max-ws-xs truncate text-slate-500" title={entry.reason}>{entry.reason}</td>
                        <td>
                          <span className={`badge ${entry.status === "APPROVED" ? "badge-success" : entry.status === "REJECTED" ? "badge-danger" : "bg-yellow-100 text-yellow-600"}`}>
                            {entry.status}
                          </span>
                        </td>

                        {isAdmin && (
                          <td className="text-center">
                            {entry.status === "PENDING" ? (
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  disabled={!!processing}
                                  className={"btn-success btn-sm"}
                                  onClick={() => handleStatusUpdate(entry._id || entry.id, "APPROVED")}>
                                  <span>{processing === (entry._id || entry.id) ? <Loader2 className="animate-spin" /> : <Check  className="w-4 h-4" />}</span>
                                </button>
                                <button
                                  disabled={!!processing}
                                  className={"btn-danger btn-sm"}
                                  onClick={() => handleStatusUpdate(entry._id || entry.id, "REJECTED")}
                                >
                                  <span>{processing === (entry._id || entry.id)  ? <Loader2 className="animate-spin" /> : <X  className="w-4 h-4" />}</span>
                                </button>
                              </div>
                            ) : null}
                          </td>
                        )}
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
