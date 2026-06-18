import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className=' shrink-0  h-full w-[25%] bg-green-400 rounded-xl'>
<div className='flex justify-between item-center p-5'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded-xl'>{data.category}</h3>
            <h4>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl ml-3 font-semibold'> {data.taskTitle}</h2>
        <p className='text-sm mt-3 ml-3'> 
           {data.taskDescription}

        </p>
        <div className='mt-4'>
            <button className='w-full bg-yellow-400'>Accepted Task </button>
        </div>

        </div>
  )
}

export default NewTask
