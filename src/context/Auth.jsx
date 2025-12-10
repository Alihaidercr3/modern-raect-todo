import { createContext, useContext, useDebugValue, useEffect, useState } from "react"
const Auth = createContext();
const intialState= {isAuth:false ,user:{}};
const AuthContext = ({children}) => {
    const [isAppLoading, setIsAppLoading] = useState(true);
    const [state,setState]= useState(intialState);
    const user = {name:"Ali",email :"Alihaider@gmail.com",uid:"12345"}
    const readProfile =()   =>{ 
        setState({isAuth:true,user})
       
        setTimeout(() => {
           setIsAppLoading (false);
        }, 3000);
    }
    useEffect (()=>{
        readProfile();
    },[])
    const handleLogout = () => {
        setState(intialState);
    }
  return (
    <Auth.Provider value={{...state ,isAppLoading, handleLogout}}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext
export const useAuth = () => useContext(Auth);