import React, { useState } from 'react'
import './Subscribe.css'
import axios from 'axios'
import { toast } from 'react-toastify'
const Subscribe = () => {
    const [email,setemail]=useState("")
    const handleemail=async()=>{
        try{
            const res=await axios.post('http://localhost:1000/api/auth/subscribe',{email},{withCredentials:true})
            if(res.data.success){
                toast("Subscribed successfully")
                setemail("")
            }else{
                toast.error(res.data.message || "Subscription failed")
            }
        }catch(error){
            toast.error(error.response?.data?.message || "Network error")
        }
    }
  return (
    <div className='subscribe'>
        <h1>Get Exclusive Offers On Your Email</h1>
        <p>Subscribe to our newletter and stay updated</p>
        <div className='input_box'> 
            <input type='text' placeholder='Enter Your Email' onChange={e=>setemail(e.target.value)}/>
            <button onClick={handleemail}>Subscribe</button>
        </div>
    </div>
  )
}

export default Subscribe