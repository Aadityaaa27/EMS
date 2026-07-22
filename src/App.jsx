import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { createEmployeeAccount, getLocalStorage } from './utils/localStorage'

const App = () => {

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


  const handleLogin = (role, email, password) => {
    const { admin } = getLocalStorage()
    const adminAccount = admin?.[0]

    if (role === 'admin') {
      if (adminAccount && email === adminAccount.email && password === adminAccount.password) {
        setUser('admin')
        setLoggedInUserData(adminAccount)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: adminAccount }))
        return
      }

      alert('Invalid admin credentials')
      return
    }

    if (userData) {
      const employee = userData.find((employeeItem) => email === employeeItem.email && employeeItem.password === password)

      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
        return
      }
    }

    alert('Invalid employee credentials')
  }

  const handleRegister = (employeeInfo) => {
    const fullName = employeeInfo.fullName?.trim()
    const email = employeeInfo.email?.trim()
    const password = employeeInfo.password

    if (!fullName || !email || !password) {
      alert('Please fill all fields')
      return
    }

    if (userData?.some((employeeItem) => employeeItem.email === email)) {
      alert('This email is already registered')
      return
    }

    const newEmployee = {
      id: Date.now(),
      firstName: fullName,
      email,
      password,
      taskCounts: {
        active: 0,
        newTask: 0,
        completed: 0,
        failed: 0
      },
      tasks: []
    }

    const updatedEmployees = createEmployeeAccount(newEmployee)
    setUserData(updatedEmployees)
    setUser('employee')
    setLoggedInUserData(newEmployee)
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: newEmployee }))
  }



  return (
    <>
      {!user ? <Login handleLogin={handleLogin} handleRegister={handleRegister} /> : ''}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} /> : (user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null) }
    </>
  )
}

export default App