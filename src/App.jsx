import { useContext, useState } from 'react'
import './App.css'
import Layout from './Layout'
import LoginForm from './LoginForm'
import { LoginContext } from './context/LoginProvider'
function App() {
    const {isUserLoggedIn}=useContext(LoginContext)
    const userState = localStorage.getItem("userLoginState")
    // console.log("userState",userState)
    // console.log("State",isUserLoggedIn)
    const [isLoggedIn,setLogin]=useState(false)
return(
<>
{userState?<Layout/>:<LoginForm setLogin={setLogin}/>}
</>
)
}

export default App
