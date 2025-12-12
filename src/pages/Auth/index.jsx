import React from 'react'
import { Routes, Route } from 'react-router-dom'


import Login from './login'
import Register from './register'    
import Nopage from '../../components/Misc'
const Auth = () => {
  return (
    <>
    
     <Routes> 
        <Route path='login' element={<Login/>}/>  
        <Route path='register' element={<Register/>}/>  
        <Route path='*' element={<Nopage/>}/>  
    </Routes> 
      
    </>
  )
}

export default Auth
