import React from 'react'
import { Routes, Route } from 'react-router-dom'


import Login from './login'
import Register from './register'    
import Nopage from '../../components/Misc'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
const Auth = () => {
  return (
    <>
    <Header/> 
     <Routes> 
        <Route path='login' element={<Login/>}/>  
        <Route path='register' element={<Register/>}/>  
        <Route path='*' element={<Nopage/>}/>  
    </Routes> 
    <Footer/>  
    </>
  )
}

export default Auth
