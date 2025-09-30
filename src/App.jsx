import { useContext, useState } from 'react'
import './App.css'
import Layout from './Layout'
import LoginForm from './LoginForm'
import { LoginContext } from './context/LoginProvider'
function App() {
 // const[isUserLoggedIn,updateLoginState]=useState(false)
    const {isUserLoggedIn}=useContext(LoginContext)
// console.log("State",isUserLoggedIn)
const [isLoggedIn,setLogin]=useState(false)
return(
<>
{isLoggedIn?<Layout/>:<LoginForm setLogin={setLogin}/>}
</>
)
}

export default App
