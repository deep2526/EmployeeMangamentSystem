import React, { useState } from 'react'

const Login = ({handleLogin}) => {
  
 
  const [email , setEmail] = useState('')         // BINDING KIYA H 2-WAY
    const [password , setPassword] = useState('') 

const SubmitHandler =(e)=>{
  e.preventDefault()
  handleLogin(email, password)
    // console.log("email is", email)
    // console.log("Password is", password)    // YE PASSORD AND EMAIL DIKHA RHA H

    setEmail('')
    setPassword('')    /// YAHA PR EK BR FILL HONE KE BAAD AUTOMATIC KHALI HO RHA 
}

  return (
    <div className=' h-screen w-screen flex justify-center items-center'>
        <div className='border-2 rounded-2xl border-emerald-500 p-20'>
            <form 

            onSubmit={(e)=>{
              SubmitHandler(e)    // SUBMIT HONE PR EVENT CHALEGA
            }}


            className='flex flex-col justify-center items-center'>

                <input 
                value={email}
                onChange={(e)=>{           // CHANGE HONE PR JO PERORM HOGA WO LIKHA H DONO INPUT ME 
                  setEmail(e.target.value)
                  
                }}

                required className='text-white outline-none bg-transparent border-2 mt-3 border-emerald-600 text-xl py-3 px-5 rounded-full  placeholder:text-gray-400' type="email" placeholder='Enter your Email' />
                  <input 
                  value = {password}
                  onChange={(e)=>{
                    setPassword(e.target.value)

                  }}
                  required className='text-white outline-none bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 mt-3 rounded-full  placeholder:text-gray-400' type="password" placeholder='Enter your Password' />
                  <button className='text-white outline-none  border-2 bg-emerald-500 text-xl py-3 px-5 mt-5 rounded-full '>Log in</button>


            </form>
        </div>
      
    </div>
  )
}

export default Login
