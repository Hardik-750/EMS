import { useEffect, useState } from "react"
import { dummyEmployeeDashboardData, dummyAdminDashboardData } from "../assets/assests"
import Loading from "../components/Loading"
import EmployeeDashboard from "../components/EmployeeDashboard"
import AdminDashboard from "../components/AdminDashboard"

const Dashboard = () => {
  const [data, setData] = useState<typeof dummyAdminDashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    setData(dummyAdminDashboardData)
    setTimeout(()=>{
      setLoading(false)
    },1000)

  },[])
  
  if(loading) return <Loading />
  if(!data) return <p className="text-center text-slate-500 py-12">Failed to load Dashboard.</p>

  switch (data.role) {
    case "ADMIN":
      return <AdminDashboard data={data} />;

    case "HR":
      return <div>HR Dashboard</div>;

    case "MANAGER":
      return <div>Manager Dashboard</div>;

    case "EMPLOYEE":
      return (
        <EmployeeDashboard data={data} />
      
      );

    default:
      return <div>Invalid user role.</div>;
  }
}

export default Dashboard
