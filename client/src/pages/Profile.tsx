import { useEffect, useState } from "react"
import { dummyProfileData } from "../assets/assests.tsx"
import Loading from "../components/Loading.tsx"
import { Lock } from "lucide-react"
import ProfileForm from "../components/ProfileForm.tsx"
import ChangePasswordModal from "../components/ChangePasswordModal.tsx"

const Profile = () => {
  const [profile, setProfile] = useState<typeof dummyProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  const fetchProfile = async ()=> {
    setProfile(dummyProfileData)
    setTimeout(()=>{
      setLoading(false)
    },1000)
  }

  useEffect(()=>{
    fetchProfile()
  }, [])

  if(loading) return <Loading />
  return (
    <div className="animated-fade-in">
      <div className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="page-subtitle">Manage your account</p>
      </div>
      {profile && <ProfileForm initialData={profile} />} 

      {/* Password Change trigger */}
      <div className="card max-w-md p-6 flex items-center justify-between">
        <div className="flex item-center gap-3">
          <div className="p-2.5 bg-slate-100 rounded-lg">
            <Lock className="w-5 h-5 text-slate-600" />
          </div>
          <div>
            <p className="font-medium text-slate-900">Password</p>
            <p>Update your account password</p>
          </div>
        </div>
        <button onClick={() => setShowPasswordModal(true)} className="btn-secondary text-sm">
          Change
        </button>
      </div>
      <ChangePasswordModal open={showPasswordModal} onClose={()=>setShowPasswordModal(false)} />
    </div>
  )
}

export default Profile
