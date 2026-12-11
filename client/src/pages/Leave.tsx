import { useCallback, useEffect, useState } from "react";
import { dummyLeaveData } from "../assets/assests.tsx";
import Loading from "../components/Loading.tsx";
import { PalmtreeIcon, PlusIcon, ThermometerIcon, UmbrellaIcon } from "lucide-react";
import LeaveHistory from "../components/leave/LeaveHistory.tsx";
import ApplyLeaveModal from "../components/leave/ApplyLeaveModal.tsx";

const Leave = () => {
  const [leaves, setLeaves] = useState<any[]>([]);
  const [loading , setLoading] = useState(true)
  const [showModel, setShowModel] = useState(false)
  const [isDeleted, setIsDeleted] = useState(false)

  const isAdmin = false;

  

  const fetchLeaves = useCallback(()=>{
    setLeaves(dummyLeaveData)
    setTimeout(()=>{
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(()=>{
    fetchLeaves()
  },[fetchLeaves])

  if(loading){ 
    return <Loading />
  }
  
  const approvedLeaves = leaves.filter((l)=>l.type === "APPROVED")
  const sickCount = leaves.filter((l)=>l.type === "SICK").length
  const casualCount = leaves.filter((l)=>l.type === "CASUAL").length
  const annualCount = leaves.filter((l)=>l.type === "ANNUAL").length

  const leaveStats = [
    {label: "Sick Leaves", value: sickCount, icon: ThermometerIcon},
    {label: "Casual Leaves", value: casualCount, icon: UmbrellaIcon},
    {label: "Annual Leaves", value: annualCount, icon: PalmtreeIcon},
  ]
  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="page-title">Leave Management</h2>
          <p className="page-subtitle">{isAdmin ? "Manage leave applications" : "Your leave history and requests"}</p>
        </div>
        {!isAdmin && !isDeleted &&(
        <button className="btn-primary flex items-center 
        gap-2 w-full sm:w-auto justify-center" onClick={()=>setShowModel(true)}>
          <PlusIcon className="w-4 h-4" />Apply for Leave</button>
        )}
      </div>
      
      {!isAdmin && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8">
          {leaveStats.map((stat) => (
            <div
              key={stat.label}
              className="card card-hover p-5 sm:p-6 flex items-center gap-4 relative overflow-hidden group"
            >
              {/* Vertical indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-slate-500/70 group-hover:bg-indigo-500/70 transition-colors" />

              {/* Icon */}
              <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-indigo-50 transition-colors duration-300">
                <stat.icon className="w-5 h-5 text-slate-600 group-hover:text-indigo-600 transition-colors duration-200" />
              </div>

              {/* Statistics */}
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>

                <p className="text-2xl font-bold text-slate-900 tracking-tight">
                  {stat.value}
                  <span className="text-sm font-normal text-slate-400 ml-1">
                    taken
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <LeaveHistory leaves={leaves} isAdmin={isAdmin} onUpdate={fetchLeaves} />

      <ApplyLeaveModal open={showModel} onClose={() => setShowModel(false)} onSuccess={fetchLeaves} />
    </div>
  )
}

export default Leave
