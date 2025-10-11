import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./reducer"

const cartStore =configureStore({

    reducer:{
        cartData:cartReducer
    }

})

export default cartStore