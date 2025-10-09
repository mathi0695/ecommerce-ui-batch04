import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./reducer"


const counterStore = configureStore({
    reducer:{
        counter:counterReducer
    }
})

export default counterStore