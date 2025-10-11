import { ErrorBoundary } from "react-error-boundary";
import Content from "./Content"
import Footer from "./Footer"
import Header from "./HeaderNew"
import Home from "./Home"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from "./context/CartContext";


function errorComponent(){
    return(
        <>
        <h4>Error Occured</h4>
        </>
    )
}

function Layout(){

    return (<>
    <CartProvider>
           <div style={{display:"flex",flexDirection:"column",minHeight:"100dvh"}}>

          
    <Header />
    <div style={{flexGrow:1}}> 
            <ErrorBoundary FallbackComponent={errorComponent}>
   
        <Content  />
            </ErrorBoundary>

    </div>
    <Footer/>
    </div>

    </CartProvider>
 
    
    </>)
}
export default Layout