// import React, { createContext } from 'react'

// export let authUser = createContext()
// const AuthuseContext = ({children}) => {
//     let [userData, setuserData] = useState(null)

//     let data = onAuthStateChanged(__staticRouterHydrationData,(useData)=>{
//         if(useData.emailVerified===true){
//             setuserData(useData)
//         }else{
//             setuserData(null)
//         }
//     })
//   return (
//    <authUser.Provider value={userData}>
//     {children}
//    </authUser.Provider>
//   )
// }

// export default AuthuseContext


import React, { createContext, useEffect, useState } from 'react'
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth"
import toast from 'react-hot-toast'
import { _Auth } from '../Backend/BackendBass'

export const authUser = createContext()

const AuthuseContext = ({ children }) => {

  const [userData, setuserData] = useState(null)

  function logout(){
    signOut(_Auth)
    setuserData(null)
    window.location.assign("")
    toast.success('Logged Out')
  }

  

  useEffect(() => {
    //Runs only once when component mounts

    const unsubscribe = onAuthStateChanged(_Auth, (user) => {
      //Firebase function,Listens for login/logout changes,Runs automatically when auth state changes

      if (user && user.emailVerified === true) {
        setuserData(user)
      } else {
        setuserData(null)
      }

    })

    return () => unsubscribe()
    //Removes the listener

  }, [])

  return (
    <authUser.Provider value={{userData,logout}}>
      {children}
    </authUser.Provider>
  )
}

export default AuthuseContext