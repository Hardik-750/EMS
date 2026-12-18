import { useCallback, useEffect, useState } from "react"
import { dummyEmployeeData, dummyPayslipData } from "../assets/assests.tsx"
import Loading from "../components/Loading"
import PayslipList from "../components/payslip/PayslipList"
import GeneratePayslipForm from "../components/payslip/GeneratePayslipForm.tsx"

const Payslip = () => {
  const [payslips, setPayslips] = useState<typeof dummyPayslipData>([])
  const [employee, setEmployee] = useState<typeof dummyEmployeeData>([])
  const [loading, setLoading] = useState(true)
  const isAdmin = true;

  const fetchPayslips = useCallback(async ()=> {
    setPayslips(dummyPayslipData)
    setTimeout(()=>{
      setLoading(false)
    },1000)
  }, [])

  useEffect(()=>{
    fetchPayslips()
  }, [fetchPayslips])

  useEffect(()=>{
    if(isAdmin) setEmployee(dummyEmployeeData)
  }, [isAdmin])

  if(loading) return <Loading />

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="page-title">Payslips</h1>
          <p className="page-subtitle">{isAdmin ? "Generate and manage payslips" : "Your payslip history"}</p>
        </div>
        {isAdmin && <GeneratePayslipForm employees={employee} onSuccess={fetchPayslips} />
        }
      </div>
      <PayslipList payslips={payslips} isAdmin={isAdmin} />
    </div>
  )
}

export default Payslip
