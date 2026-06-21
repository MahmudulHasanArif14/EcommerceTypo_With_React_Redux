import React from 'react'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import Home from './pages/Home'
import Login from './pages/Login'
import MainRoutes from './routes/MainRoutes'
import Nav from './components/Nav'

const App = () => {


 




  return (
    <div className="min-h-screen ">

      <Nav/>
      <MainRoutes />

    </div>
  )
}

export default App