import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Login from '../pages/Login'
import AuthWrapper from '../pages/AuthWrapper'

const MainRoutes = () => {
  return (
      <Routes>
          <Route path="/" element={<Home />} />
         
      
      {/* route authetication */}
      <Route path="/Product" element={<AuthWrapper><Products /></AuthWrapper>} />
          <Route path="/Login" element={<Login />} />
         
    </Routes>
  )
}

export default MainRoutes