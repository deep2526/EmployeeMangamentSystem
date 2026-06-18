import React from 'react'

const AcceptTask = ({data}) => {
  return (
    
              <div className=' shrink-0  h-full w-[25%] bg-gray-500  rounded-xl'>
<div className='flex justify-between item-center p-5'>
            <h3 className='bg-violet-500 text-sm px-3 py-1 rounded-xl'>{data.category}</h3>
            <h4>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl ml-3 font-semibold'> {data.taskTitle}</h2>
        <p className='text-sm mt-3 ml-3'> 
            {data.taskDescription}
        </p>
        <div className='flex justify-between mt-4 '>
            <button className='bg-green-500 py-1 px-2  text-sm'> Mark as Completed</button>
        <button className='bg-red-600 py-1 px-2  text-sm'> Mark as Failed</button>
        </div>
    </div>
  )
}

export default AcceptTask
