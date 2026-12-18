import { X } from "lucide-react"
import { useState } from "react"

interface ApplyLeaveModalProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

const ApplyLeaveModal = ({ open, onClose, onSuccess } : ApplyLeaveModalProps) => {
    
    const [loading, setLoading] = useState(false)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split("T")[0];

    const handleSubmit = async (e: { preventDefault: () => void })=>{
      e.preventDefault()
      setLoading(true)
    }

    if(!open){
      return null
    }

    return (
    <div className=" fixed inset-0 z-50 flex item-center justify-center p-4 bg-black/40 
    backdrop-blur-sm" onClick={onClose}>
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-in" 
        onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 pb-0">
                <div>
                    <h2 className="text-lg font-semibold text-slate-800">Apply for Leave</h2>
                    <p className="text-sm text-slate-400 mt-0.5">Submit your leave request for approval</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="p-6 pt-0">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Leave Type</label>
                        <select className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                            <option value="annual">Annual Leave</option>
                            <option value="sick">Sick Leave</option>
                            <option value="casual">Casual Leave</option>
                        </select>  
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                        <input
                            type="date"
                            required
                            min={minDate}
                            className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                        <input
                            type="date"
                            required
                            min={minDate}
                            className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Reason</label>
                        <textarea
                            rows={4}
                            className="border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Please provide a reason for your leave request..."
                        />
                    </div>
                </div>
                <div className="p-6 pt-0 border-t border-slate-200 flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-4.5 px-6 mt-4 rounded-lg transition-colors disabled:opacity(5)"
                    >
                        {loading ? "Submitting..." : "Submit Request"}
                    </button>
                </div>
            </form>
        </div>
      
    </div>
  )
}

export default ApplyLeaveModal
