import { useState} from "react"
import counterStyle from "./Counter.module.css"
import styled from 'styled-components';
import {Box, Button, Modal, Typography} from "@mui/material"
import CircularProgress from '@mui/material/CircularProgress';
import * as React from 'react';
import { CartContext } from "./context/CartContext";
import { useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrease, increase } from "./redux/counter/reducer";


function Counter() {
    const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    p: 4,
};
    
    const Amazon = styled.button`
    color:yellow;
    background-color:green
    `
    const[isOpen,setOpen]=React.useState(false)  
    // let {count}=useState(1)
    // let {count,setCount}=useContext(CartContext)
    const count = useSelector(store=>store.counter.count)
    const dispatch =useDispatch()
    // console.log("count",count)
    let isSpin =false

    function decreaseHandler(){
        // count = count-1
        // setCount(count)
        // console.log("counter value changed to ",count)
        dispatch(decrease())
    }

    function increaseHandler(){
        // count = count+1

        // setCount(count)
        // console.log("counter value changed to ",count)
        dispatch(increase())
        
    }
    function handleClose(){
        setOpen(false)

    }
    function Timer() {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => setCount(c => c + 1), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  return <p>Seconds passed: {count}</p>;
}
  

    

    if(count< 10){
        isSpin =true
    }
    // if(count>3){
    //   return new Error
    // }
    // if(count>10){
    //     setOpen(true)
    // }
    return <>
       <div style={{display:"flex",justifyContent:"space-between",margin:"20px"}}>
        <Button variant="contained" onClick={decreaseHandler}>-</Button>
        {isSpin? <h4>{count}</h4> : <CircularProgress color="inherit" />}
        <Button variant="contained" onClick={increaseHandler}>+</Button>
        </div>
        <p>Loading will Visible after 10!</p>
        <Typography variant="h4">The Value is {count}</Typography>
        <Button variant="contained" onClick={()=>setOpen(true)}>Click To Open Dialog</Button>
    <Timer></Timer>
        <Modal
  open={isOpen}
//   onClose={handleClose}
>
  <Box sx={style}>
    <div style={{display:"flex",flexDirection:"column",gap:30}}>
    <Typography id="modal-modal-title" variant="h6" component="h2">
      Text in a modal
    </Typography>
    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
      You Just Opened the Dialog Box .
    </Typography>
    <Button onClick={handleClose} variant="contained" color="error">Close</Button>
    </div>
    
  </Box>
</Modal>

    </>
}
export default Counter


// Portal
// Error Boundaries