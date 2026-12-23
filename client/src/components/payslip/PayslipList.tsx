import { format } from "date-fns/format"
import { Download } from "lucide-react"

interface Payslip {
  _id?: string
  id?: string
  year: number
  month: number
  basicSalary?: number
  netSalary?: number
  employee?: {
    firstName?: string
    lastName?: string
  }
}

interface PayslipsListProps {
  payslips: Payslip[]
  isAdmin: boolean
}

const PayslipList = ({ payslips, isAdmin }: PayslipsListProps) => {
  return (
        <div className="card overflow-hidden">
          
          <div className="overflow-x-auto">
            <table className="table-mordern w-full min-w-187.5 text-center">
              <thead>
                <tr>
                    {isAdmin && <th>Employee</th>}
                  <th>Period</th>
                  <th>Basic Salary</th>
                  <th>Net Salary</th>
                  {isAdmin && <th className="text-center">Action</th>}
                </tr>
              </thead>
              <tbody>
                {payslips.length === 0 ? (
                  <tr>
                    <td className="text-center py-12 text-slate-400" colSpan={isAdmin ? 5: 4}>
                      No payslips found.
                    </td>
                  </tr>
                ) : (
                  payslips.map((payslip) => (
                      <tr key={payslip._id || payslip.id}>
                        {isAdmin && (
                            <td className="text-slate-900">{payslip.employee?.firstName}
                            {payslip.employee?.lastName}
                          </td>
                        )}
                        <td className="text-slate-500">
                          {format(new Date(payslip.year, payslip.month - 1), "dd MMM yyyy")}
                        </td>
                        <td className='text-xs text-slate-500'>
                          ${payslip.basicSalary?.toLocaleString()}
                        </td>
                        <td className="max-ws-xs truncate text-slate-500">
                          ${payslip.netSalary?.toLocaleString()}
                        </td>
                        <td className="text-center">
                          <button onClick={() => window.open(`/print/payslip/${payslip._id || payslip.id}`, "_blank")}
                            className="inline-flex items-center px-3 py-1.5 text-xs font-medium 
                            rounded text-blue-600 bg-blue-50 hover:bg-blue-100 
                            transition-colors ring-1 ring-blue-600/10">
                            <Download className="w-3 h-3 mr-1.5" />
                            Download
                          </button>
                        </td>

                      </tr>
                  )))
                }
              </tbody>
            </table>
          </div>
        </div>
  )
}

export default PayslipList
