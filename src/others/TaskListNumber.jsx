import React from 'react'

const TaskListNumber = ({data}) => {

  return (
    <div className='flex  mt-10 justify-between gap-5  screen'>
        <div className='  rounded-xl w-[45%] py-3 px-8 bg-pink-400'>
            <h2 className='text-3xl font-semibold '>{data.taskCounts.newTask}</h2>
             <h3 className='text-xl font-semibold '>New Task</h3>
        </div>
         <div className='  rounded-xl w-[45%] py-3 px-8 bg-blue-400'>
            <h2 className='text-3xl font-semibold '>{data.taskCounts.completed}</h2>
             <h3 className='text-xl font-semibold '>Completed Task</h3>
        </div>
         <div className='  rounded-xl w-[45%] py-3 px-8 bg-green-400'>
            <h2 className='text-3xl font-semibold '>{data.taskCounts.active}</h2>
             <h3 className='text-xl font-semibold '>Accepted Task</h3>
        </div>
         <div className='  rounded-xl w-[45%] py-3 px-8 bg-red-500'>
            <h2 className='text-3xl font-semibold '>{data.taskCounts.failed}</h2>
             <h3 className='text-xl font-semibold '>Failed Task</h3>
        </div>
      
    </div>
  )
}

export default TaskListNumber
