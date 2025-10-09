import { createContext, useState } from "react";

export const LoginContext = createContext();

export const LoginProvider=({children})=>{

    const [isUserLoggedIn,updateLoginState]=useState(false)

    return(
        <LoginContext.Provider value={{isUserLoggedIn,updateLoginState}}>
            {children}
        </LoginContext.Provider>
    )

}