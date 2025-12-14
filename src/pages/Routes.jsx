import { Navigate, Route,Routes } from 'react-router-dom'
import Frontend from './Frontend/index.jsx'
import Auth from './Auth/index.jsx'
import Dashboard from './Dashboard/index.jsx'
import { useAuth } from '../context/Auth.jsx'

const Index = () => {
  const { isAuth } = useAuth()
  return (
   <Routes>
    <Route path='/*' element={<Frontend/>}/>
    <Route path='/auth/*'  element={!isAuth?<Auth/>:<Navigate to="/" /> }/>
    <Route path='/dashboard/*' element={isAuth?<Dashboard/>:<Navigate to="/" />}/>
   </Routes>
  )
}

export default Index
