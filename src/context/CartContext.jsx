import { createContext, useState } from "react";



export const CartContext = createContext();


export const CartProvider = ({children})=>{
        let [count,setCount]=useState(1)

        return(
           <CartContext.Provider value={{count,setCount}}>
            {children}
           </CartContext.Provider>

        )


}