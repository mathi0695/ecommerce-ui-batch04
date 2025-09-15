import { useState } from "react"
import counterStyle from "./Counter.module.css"
import styled from 'styled-components';
import {Button} from "@mui/material"


function Counter() {
    
    const Amazon = styled.button`
    color:yellow;
    background-color:green
    `

    let[count,setCount]=useState(0)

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

    return <>
        <p>this is Counter</p>
        <div className={counterStyle.counter}>
            <Amazon onClick={decrease}>-</Amazon>
            <p>{count}</p>
            <Amazon onClick={increase}>+</Amazon>
        </div>
        <Button variant="contained" >Material Button</Button>
    </>
}
export default Counter