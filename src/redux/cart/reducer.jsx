import { createSlice } from "@reduxjs/toolkit"
import { act } from "react"



const cartSlice = createSlice({
    name:"cartProducts",
    initialState:{
        cartCount:0,
        productDetails:[]
    },
    reducers:{
        cartIncrease:(state,action)=>{
            return{...state,cartCount:state.cartCount+1}
        },
        cartDecrease:(state,action)=>{
             return{...state,cartCount:state.cartCount-1}
        },
        addCart:(state,action)=>{
            return{...state,productDetails: [...state.productDetails, action.payload]}
        }
    }
})

export const {cartIncrease,cartDecrease,addCart}=cartSlice.actions

export default cartSlice.reducer