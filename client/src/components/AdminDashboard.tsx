import { Building2Icon, CalendarIcon, FileTextIcon, UserIcon } from "lucide-react";
import type { dummyAdminDashboardData } from "../assets/assests";
import AttendanceChart from "./admin-dashbord-grid/AttendanceChart";
import LeaveTrends from "./admin-dashbord-grid/LeaveTrends";
import LeaveApplications from "./admin-dashbord-grid/LeaveApplications";
import EmployeeGrowthChart from "./admin-dashbord-grid/EmployeeGrowthChart";

type AdminDashboardProps = {
  data: typeof dummyAdminDashboardData;
};

const AdminDashboard = ({ data }: AdminDashboardProps) => {

  const stats = [
        {
            icon: CalendarIcon,
            value: data.todayAttendance,
            title: "Todays' Attendance",
            subtitle: "Checked in today"
        },
        { 
            icon: UserIcon,
            value: data.totalEmployees,
            title: "Total Employees",
            subtitle: "Active Staff Members"
        },
        {
            icon: Building2Icon,
            value: data.totalDepartments,
            title: "Total Departments",
            subtitle: "organizational Units"
        },
        {
            icon: FileTextIcon,
            value: data.pendingLeaves,
            title: "Pending Leaves",
            subtitle: "Awaiting Approval"
        },
  ]
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back, Admin - here's your overview</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
        {stats.map((s) => (
          <div key={s.title} className="card card-hover p-5 sm:p-6 relative overflow-hidden group flex items-center justify-between">
            <div>
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full bg-slate-500/70 group-hover:bg-indigo-500/70" />
              <p className="text-sm font-medium text-slate-700">{s.title}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
            </div>
            <s.icon className="size-10 p-2.5 rounded-lg bg-slate-100 text-slate-600 
            group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all 
            duration-200" />
            
          </div>
        ))}
      </div>
      
      {/*Chart and List of the Dashborad*/}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <AttendanceChart />
        </div>

        <div className="dashboard-card">
          <LeaveTrends />
        </div>

        <div className="dashboard-card">
          <EmployeeGrowthChart />
        </div>

        <div className="dashboard-card">
          <LeaveApplications />
        </div>
      </div>

    </div>
  )
}

export default AdminDashboard
