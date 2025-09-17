import { useEffect, useState } from "react"
import counterStyle from "./Counter.module.css"
import styled from 'styled-components';
import {Button, CircularProgress} from "@mui/material"


function Counter() {
    
    const Amazon = styled.button`
    color:yellow;
    background-color:green
    `

    let[count,setCount]=useState(0)

let [loader,setLoader]=useState(false)
    function decrease(){
        count = count-1
        setCount(count)
        console.log("counter value changed to ",count)
    }

    function increase(){
        count = count+1
        setCount(count)
        console.log("counter value changed to ",count)
    }

    useEffect(()=>{
        console.log("component is mounted")
    },[])

    useEffect(()=>{
        console.log("component is updated")
        setLoader(true)
        setTimeout(()=>{
        setLoader(false)
        },2000)

    },[count])

    useEffect(()=>{
        return ()=>{
            console.log("component is unmounted")
        }
    },[])

    return <>
        <p>this is Counter</p>
        
        <div className={counterStyle.counter}>
            <Button onClick={decrease}>-</Button>
            {loader?<CircularProgress />:<p>{count}</p>}
            
            <Button onClick={increase}>+</Button>
        </div>
        <Button variant="contained" >Material Button</Button>
    </>
}
export default Counter