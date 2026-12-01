// @ts-nocheck
import { Toaster } from "react-hot-toast"
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginLanding from "./pages/LoginLanding";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Employee from "./pages/Employee";
import Leave from "./pages/Leave";
import Payslip from "./pages/Payslip";
import Attendance from "./pages/Attendance";
import PrintPaySlip from "./pages/PrintPaySlip";
import Settings from "./pages/Settings";
import LoginForm from "./components/LoginForm";



const App = () => {
  return (
    <>
    <Toaster />
    <Routes>
        <Route path= "/login" element={<LoginLanding />} />

        <Route path= "/login/admin" element={<LoginForm role="admin" 
        title="Admin Portal" subtitle="Sign in to manage the organisation" />} />
        <Route path= "/login/employee" element={<LoginForm role="employee" 
        title="Employee Portal" subtitle="Sign in to Manage your account." />} />
        <Route path= "/login/hr" element={<LoginForm role="hr" 
        title="HR Portal" subtitle="Sign in to manage the organisation" />} />
        <Route path= "/login/manager" element={<LoginForm role="manager" 
        title="Manager Portal" subtitle="Sign in to Manage your account." />} />

        <Route element = {<Layout />}> 
        {/*all the routes made 
        inside the layout route will not change the basic format 
        just the values got changes and also not redirect or 
        navigate to the another page it do change the route or 
        url but the the basic look will remain same and every other details 
        and feature will look on that layout/design. */}
          
          <Route path = "/dashboard" element= {<Dashboard/>}/>      
          <Route path = "/employees" element= {<Employee/>}/>
          <Route path = "/leave" element= {<Leave/>}/>
          <Route path = "/payslip" element= {<Payslip />}/>
          <Route path = "/attendance" element= {<Attendance/>}/>
          <Route path = "/setting" element= {<Settings/>}/>
        
        </Route>
        <Route path= "/print/payslip/:id" element={<PrintPaySlip />} />
        <Route path= "*" element={<Navigate to={"/dashboard"} replace />} />
      </Routes>
    </>
  )
}

export default App;
