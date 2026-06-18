import React from 'react'
import Header from '../../../others/Header'
import TaskListNumber from '../../../others/TaskListNumber'
import TaskList from '../../TaskList/TaskList'
import AdminDashboard from './AdminDashboard'

const EmployeeDashboard = (props) => {
  return (
    <div className='p-8 bg-[#1C1C1C] h-screen'>
     
    <Header changeUser={props.changeUser} data={props.data}/>   
    <TaskListNumber  data={props.data} />
    <TaskList  data={props.data}/>    
   
   
    </div>
  )
}

export default EmployeeDashboard
