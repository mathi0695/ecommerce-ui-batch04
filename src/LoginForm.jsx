import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Box, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput } from "@mui/material";
import { useContext, useState } from "react";
import Button from '@mui/material/Button';
import { LoginContext } from "./context/LoginProvider";


function LoginForm({setLogin}) {
const [showPassword, setShowPassword] = useState(false);
const [password,setPasswaord]=useState('')
const [username,setUserName]=useState('')
// const isUserLoggedIn=useContext(LoginContext)

    const {isUserLoggedIn,updateLoginState}=useContext(LoginContext)

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  function handleClick(){

  if((password == 'admin' && username == "admin") ){
  setLogin(true)
  updateLoginState(true)
  localStorage.setItem("userLoginState",true)
  }

  }
 

  // const handleMouseDownPassword = (event) => {
  //   event.preventDefault();
  // };

  // const handleMouseUpPassword = (event) => {
  //   event.preventDefault();
  // };
  return (

    <>
    <Box sx={{border:1,borderColor:"gray",position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",padding:"50px"}}>
      <div style={{display:"flex",flexDirection:"column"}}>
         <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
            <InputLabel >Username</InputLabel>

          <OutlinedInput
          fullWidth:true
          type="text"
          label="Username"
          value={username}
          onChange={(event)=>setUserName(event.target.value)} // 4. Attach the change handler

          />
        </FormControl>
        <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
          <InputLabel >Password</InputLabel>
          <OutlinedInput
          value={password}
          onChange={(event)=>setPasswaord(event.target.value)}
            type={showPassword ? 'text' : 'password'}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? 'hide the password' : 'display the password'
                  }
                  onClick={handleClickShowPassword}
                  // onMouseDown={handleMouseDownPassword}
                  // onMouseUp={handleMouseUpPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility  />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
        </FormControl>
        <Button variant="contained" onClick={handleClick}>Submit</Button>

      </div>
    </Box>
    </>
 
  )
}

export default LoginForm;