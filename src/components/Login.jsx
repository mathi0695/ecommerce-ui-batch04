import { Box, Button, TextField, Typography } from "@mui/material"
import { useContext, useState } from "react"
import { LoginContext } from "../context/LoginContext"

function Login({setLogin}){

    const{setUserLoggedin} = useContext(LoginContext)
    const [email,setEmail]=useState()
    const [password,setPassword]=useState()
    async function handleLogin(){

       let apiAddress = import.meta.env.VITE_API_URL
        // send to backend
        const response = await fetch( `${apiAddress}/users/login`,{
            method:"POST",
            body:JSON.stringify({username:email,password}),
            headers:{
                "Content-Type":"application/json"
    }
        })

        if(response.status==403){
            alert("wrong creds")
        }else{
            const token = await response.text()
            localStorage.setItem("token",token)
            localStorage.setItem("username",email)
            localStorage.setItem("isLoggedin",true)
            setUserLoggedin(true)
        }
        
    }

    return(
        <>
        <Box sx={{
    display: "flex",
    flexDirection: "column",
    maxWidth:" 50%",
    alignItems: "center",
    gap: "20px",
    border: "1px solid blue",
    position:"absolute",
    top:"50%",
    left:"50%",
    transform:"translate(-50%,-50%)",
    padding:"20px"
}}>

            <Typography>Login</Typography>
        <TextField onChange={(event)=>setEmail(event.target.value)} type="email" required placeholder="type your email here" value={email}></TextField>
        <TextField onChange={(event)=>setPassword(event.target.value)} type="password" required placeholder="Password" value={password}></TextField>
        <Button onClick={handleLogin} variant="contained">Login</Button>

        </Box>
        

        
        </>
    )
}
export default Login