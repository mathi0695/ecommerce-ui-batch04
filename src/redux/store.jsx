import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "./reducer"

const CounterStore = configureStore({
    reducer:{
        counter:counterReducer
    }
})

export default CounterStore