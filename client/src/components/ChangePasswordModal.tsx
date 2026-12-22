import { useState } from "react"

const ChangePasswordModal = () => {
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState({type:"", text:""})

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
    }

    if(!open) return null;

    
  return (
    <div>
      
    </div>
  )
}

export default ChangePasswordModal
