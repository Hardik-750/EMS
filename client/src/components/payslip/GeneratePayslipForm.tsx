import { Loader2, Plus, X } from "lucide-react";
import { useState, type FormEvent } from "react";


interface GeneratePayslipFormProps{
    employees: { id: string; firstName: string; lastName: string; position: string }[],
    onSuccess: string,
}


const GeneratePayslipForm = ({ employees, onSuccess }: GeneratePayslipFormProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    if(!isOpen) return (
        <button onClick={()=>setIsOpen(true)}
        className="btn-primary flex items-center gap-2"
        ><Plus className="w-4 h-4" />Generate Payslip</button>
    );

    const handleSubmit = async (e: FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
    }
    return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm 
    flex items-center justify-center z-50 p-4">
      <div className="card max-w-lg w-full p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
            <h3>Generate Monthly Payslip</h3>
            <button onClick={()=>setIsOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1">
                <X size={20} />
            </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Employee</label>
                <select name="employeeId" defaultValue="" required>
                    <option value="">Select Employee</option>
                    {employees.map((emp) => (
                        <option key={emp.id} value={emp.id}>
                            {emp.firstName} {emp.lastName} {emp.position}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Month</label>
                <select name="month" defaultValue={new Date().getMonth() + 1} required>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => 
                        (
                            <option key={m} value={m} >
                                {m}
                            </option>
                        )
                    )}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Year</label>
                <input type="number" name="year" defaultValue={new Date().getFullYear()} />
            </div>
            {/*Basic Salary */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Basic Salary</label>
                <input type="number" name="basicSalary" defaultValue={0} />
            </div>
            {/* Allowances */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Allowances</label>
                <input type="number" name="allowances" defaultValue={0} />
            </div>
            {/* Deductions */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Deductions</label>
                <input type="number" name="deductions" defaultValue={0} />
            </div>

            {/* Button */}
            <div className="flex justify-end gap-3 mt-4">
                <button onClick={()=>setIsOpen(false)} type="button" className="btn-secondary">
                    Cancel
                </button>
                <button type="submit" className="btn-primary flex items-center" disabled={loading}>
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Generate 
                </button>
            </div>
            
        </form>
      </div>
    </div>
  )
}

export default GeneratePayslipForm
