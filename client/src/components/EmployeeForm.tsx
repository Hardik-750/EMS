import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEPARTMENTS } from "../assets/assests";
import { Loader2Icon } from "lucide-react";

interface EmployeeUser {
  role: "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";
}

interface EmployeeFormData {
  firstName?: string;
  lastName?: string;
  phone?: string;
  joinDate?: string;
  bio?: string;
  department?: string;
  position?: string;
  basicSalary?: number;
  allowances?: number;
  deductions?: number;
  employmentStatus?: "ACTIVE" | "INACTIVE";
  email?: string;
  user?: EmployeeUser;
}

interface EmployeeFormProps {
  initialData?: EmployeeFormData | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const EmployeeForm = ({ initialData, onSuccess, onCancel }: EmployeeFormProps) => {

  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const isEditMode = !!initialData;
  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault()
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl animate-fade-in">
      {/*--------------- Personal Details -------------- */}
      <div className="card p-5 sm:p-6">
        <h3 className="font-medium mb-6 pb-4 border-b border-slate-100">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700">
          <div>
            <label className="block mb-2">First Name</label>
            <input
              name="firstName"
              required
              defaultValue={
                typeof initialData?.firstName === "string"
                  ? initialData.firstName
                  : ""
              }
            />
          </div>
          <div>
            <label className="block mb-2">Last Name</label>
            <input
              name="lastName"
              required
              defaultValue={
                typeof initialData?.lastName === "string"
                  ? initialData.lastName
                  : ""
              }
            />
          </div>
          <div>
            <label className="block mb-2">Phone Number</label>
            <input
              name="phone"
              required
              defaultValue={
                typeof initialData?.phone === "string"
                  ? initialData.phone
                  : ""
              }
            />
          </div>
          <div>
            <label className="block mb-2">Join Date</label>
            <input
              type="date"
              name="joinDate"
              required
              defaultValue={
                typeof initialData?.joinDate === "string"
                  ? new Date (initialData.joinDate).toISOString().split("T")[0]
                  : ""
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block mb-2">Bio</label>
            <textarea
              name="bio"
              defaultValue={
                typeof initialData?.bio === "string"
                  ? initialData.bio
                  : ""
              }
              rows={3}
              className="resize-none"
              placeholder="Brief description....."
            />
          </div>
        </div>
      </div>
      {/*-----------Employement Details-------------- */}
      <div className="card p-5 sm:p-6">
        <h3 className="text-base font-medium text-slate-900 mb-6 pb-4 border-b border-slate-100">Employement Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700">
          <div>
            <label className="block mb-2">Departments</label>
            <select name="department" 
            defaultValue={
              typeof initialData?.department === "string"
              ? initialData.department
              : ""}>
                <option value="">Select Department</option>
                {DEPARTMENTS.map((deptName)=>(
                  <option key={deptName} value={deptName}>{deptName}
                  </option>
                ))} 
            </select>
          </div>
          <div>
            <label className="block mb-2">Position</label>
            <input
              name="position"
              required
              defaultValue={
                typeof initialData?.position === "string"
                  ? initialData.position
                  : ""
              }
            />
          </div>
          <div>
            <label className="block mb-2">Salary</label>
            <input
              type="number"
              name="basicSalary"
              required
              min="0"
              step="0.01"
              defaultValue={
                typeof initialData?.basicSalary === "number"
                  ? initialData.basicSalary
                  : "0"
              }
            />
          </div>
          <div>
            <label className="block mb-2">Allowances</label>
            <input
              type="number"
              name="allowances"
              required
              min="0"
              step="0.01"
              defaultValue={
                typeof initialData?.allowances === "number"
                  ? initialData.allowances
                  : "0"
              }
            />
          </div>
          <div>
            <label className="block mb-2">Deductions</label>
            <input
              type="number"
              name="deductions"
              required
              min="0"
              step="0.01"
              defaultValue={
                typeof initialData?.deductions === "number"
                  ? initialData.deductions
                  : "0"
              }
            />
          </div>
          {isEditMode && (
            <div>
              <label className="block mb-2">Status</label>
              <select name="employmentStatus" 
              defaultValue={typeof initialData?.employmentStatus === "string"
                  ? initialData.employmentStatus
                  : ""}>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          )}
        </div>
      </div>
      {/*----------- Account Setup-------------- */}
      <div className="card p-5 sm:p-6">
        <h3 className="text-base font-medium text-slate-900 mb-6 pb-4 border-b border-slate-100">Account Setup</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700">
          <div className="sm:col-span-2">
            <label className="block mb-2">Work Email</label>
            <input
              type="email"
              name="email"
              required
              defaultValue={
                typeof initialData?.email === "string"
                  ? initialData.email
                  : ""
              }
            />
          </div>
          {!isEditMode && (
            <div>
            <label className="block mb-2">Temporary Password</label>
            <input
              type="password"
              name="password"
              required
            />
          </div>
          )}
          {isEditMode && (
          <div>
            <label className="block mb-2">Change Password(Optional)</label>
            <input
              type="password"
              name="password"
              placeholder="Leave blank to keep current"
            />
          </div>
          )}
          <div>
            <label className="block mb-2">System Role</label>
            <select
              name="role"
              defaultValue={typeof initialData?.user?.role === "string"
                  ? initialData.user.role
                  : "EMPLOYEE"}
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="ADMIN">Admin</option>
              <option value="HR">HR</option>
              <option value="MANAGER">Manager</option>
            </select>
          </div>
        </div>
      </div>
      {/*-----------Buttons-------------- */}
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={()=> (onCancel ? onCancel() : navigate(-1))}>
          Cancel
        </button>
        <button type="submit" className="btn-primary flex items-center justify-center">
          {loading && <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />}
          {isEditMode ? "Update Employee" : "Create Employee"}
        </button>
      </div>
    </form>
  )
}

export default EmployeeForm
