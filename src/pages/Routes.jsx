import { Route,Routes } from 'react-router-dom'
import Frontend from './Frontend/index.jsx'
import Auth from './Auth/index.jsx'
import Dashboard from './Dashboard/index.jsx'

const Index = () => {
  return (
   <Routes>
    <Route path='/*' element={<Frontend/>}/>
    <Route path='/auth/*' element={<Auth/>}/>
    <Route path='/dashboard/*' element={<Dashboard/>}/>
   </Routes>
  )
}

export default Index
