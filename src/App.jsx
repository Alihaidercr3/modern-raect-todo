import React from 'react'
import './index.css'
import Routes from './pages/Routes'
import { ConfigProvider } from 'antd'
import Loader from './components/Misc/ScreenLoader'
import { useAuth } from './context/Auth'
const App = () => {
  const {isAppLoading}= useAuth()
  return (
<ConfigProvider theme={{ token: { colorPrimary: '#1d3557' }, components: { Button: { controlOutlineWidth: 0, colorBorder: 'transparent', colorBorderFocus: 'transparent' } } }}>

{!isAppLoading ?<Routes/> :<Loader/>}
  </ConfigProvider>
  )
}

export default App
  