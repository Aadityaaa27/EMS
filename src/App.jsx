import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const publicDemoUser = {
    id: 999,
    firstName: 'Public Demo',
    email: 'demo@ems.com',
    password: 'demo123',
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: 'Preview task one',
        taskDescription: 'This account is meant for public product preview.',
        taskDate: '2026-07-09',
        category: 'Demo'
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: 'Preview task two',
        taskDescription: 'It uses sample data only and is safe to share.',
        taskDate: '2026-07-09',
        category: 'Demo'
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: 'Preview task three',
        taskDescription: 'Completed demo task for dashboard preview.',
        taskDate: '2026-07-08',
        category: 'Demo'
      }
    ]
  }

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }

  },[])


  const handleLogin = (email, password) => {
    if (email == publicDemoUser.email && password == publicDemoUser.password) {
      setUser('demo')
      setLoggedInUserData(publicDemoUser)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'demo', data: publicDemoUser }))
    }
    if (email == 'admin@example.com' && password == '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee',data:employee }))
      }
    }
    else {
      alert("Invalid Credentials")
    }
  }

  const updateEmployeeTask = (taskIndex, action) => {
    if (!userData || !loggedInUserData) return

    const updatedEmployees = userData.map((employee) => {
      if (employee.id !== loggedInUserData.id) {
        return employee
      }

      const updatedTasks = employee.tasks.map((task, currentIndex) => {
        if (currentIndex !== taskIndex) {
          return task
        }

        if (action === 'accept' && task.newTask) {
          return { ...task, newTask: false, active: true }
        }

        if (action === 'complete' && task.active) {
          return { ...task, active: false, completed: true }
        }

        if (action === 'fail' && task.active) {
          return { ...task, active: false, failed: true }
        }

        if (action === 'reopen' && (task.completed || task.failed)) {
          return {
            ...task,
            active: true,
            newTask: false,
            completed: false,
            failed: false
          }
        }

        return task
      })

      const updatedCounts = updatedTasks.reduce(
        (counts, task) => ({
          active: counts.active + (task.active ? 1 : 0),
          newTask: counts.newTask + (task.newTask ? 1 : 0),
          completed: counts.completed + (task.completed ? 1 : 0),
          failed: counts.failed + (task.failed ? 1 : 0)
        }),
        { active: 0, newTask: 0, completed: 0, failed: 0 }
      )

      const updatedEmployee = {
        ...employee,
        tasks: updatedTasks,
        taskCounts: updatedCounts
      }

      setLoggedInUserData(updatedEmployee)
      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({ role: user, data: updatedEmployee })
      )

      return updatedEmployee
    })

    setUserData(updatedEmployees)
  }



  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} data={loggedInUserData} /> : (user == 'employee' || user == 'demo' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} onTaskAction={updateEmployeeTask} /> : null) }
    </>
  )
}

export default App