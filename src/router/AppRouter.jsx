import React, { useContext } from 'react'
import {Routes, Route} from "react-router-dom"
import PublicRoute from './PublicRoute'
import ProtectedRoute from './ProtectedRoute'
import Homepage from '../pages/publicpages/Homepage'
import About from '../pages/publicpages/About'
import Register from '../pages/publicpages/Register'
import Dashboard from '../layout/dashboard'
import Salary from '../pages/protectedpages/Salary'



function AppRouter() {
  return (
    <Routes>
    {/* Public */}
    <Route element={<PublicRoute />}>
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>
  
    {/* Protected */}
    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/salary" element={<Salary />} />
    </Route>
  
    <Route path="*" element={<h1>404 Page Not Found</h1>} />
  </Routes>

  )
}

export default AppRouter
