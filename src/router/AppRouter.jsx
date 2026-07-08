import React from 'react'
import {Routes, Route} from "react-router-dom"
import Homepage from '../pages/Homepage'
import About from '../pages/About'


function AppRouter() {
  return (
        <Routes>
            <Route path='/' element={<Homepage />} />
            <Route path='/about' element={<About />} />
            <Route path='*' element={<h1>Page Not Found</h1>} />
        </Routes>
  )
}

export default AppRouter
