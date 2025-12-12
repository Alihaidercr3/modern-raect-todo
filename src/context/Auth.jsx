import { createContext, useContext, useDebugValue, useEffect, useState } from "react"
const Auth = createContext();
const intialState= {isAuth:false ,user:{}};
const AuthContext = ({children}) => {
    const [isAppLoading, setIsAppLoading] = useState(true);
    const [state,setState]= useState(intialState);
    const readProfile =()   =>{ 
      const user = JSON.parse(localStorage.getItem("user"));
      if (user) {
          setState({isAuth:true,user});
      }
        setTimeout(() => {
           setIsAppLoading (false);
        }, 1500);
    }
    useEffect (()=>{
        readProfile();
    },[])
    const handleLogout = () => {
      localStorage.removeItem("user");
        
      setState(intialState);

    }
  return (
    <Auth.Provider value={{...state ,isAppLoading, handleLogout, dispatch:setState}}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext
export const useAuth = () => useContext(Auth);