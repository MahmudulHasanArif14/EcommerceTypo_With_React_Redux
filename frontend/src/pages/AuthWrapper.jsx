import React from 'react'
import { Navigate } from 'react-router-dom';

const AuthWrapper = (props) => {
   
  const user= JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return props.children;
  }  
  return (
   <Navigate to="/Login" replace={true} />
  )
}

export default AuthWrapper