import React, { useState } from 'react'

const Header = (props) => {
 
  // const [username, setUsername] = useState( ' ' )

  // if(!data){
  //   setUsername('admin')
  // }else{
  //   setUsername(data.firstName)
  // }

  const logOutUser = () =>{
    localStorage.removeItem('loggedInUser')
   props.changeUser('')
    // window.location.reload()
    console.log(props.firstName)
    
  }
  
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello <br/> <span className='text-3xl font-semibold'>  {props.data?.firstName || props.firstName || 'Admin'}</span></h1>
      <button  onClick = {logOutUser} className='bg-red-600 text-lg font-medium text-white px-5 py-3 rounded-small'> Log Out</button>
    </div>
  )
}

export default Header
