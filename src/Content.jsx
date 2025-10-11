import About from "./About";
import Checkout from "./Checkout";
import Contact from "./Contact";
import Counter from "./Counter";
import Home from "./Home"
import ProductOverView from "./components/ProductOverView"
import {  Routes, Route,  } from 'react-router-dom';


function Content(){
    return(
        <>
        <div style={{minHeight:"1000px"}}> 
 <Routes>
        <Route  path="/" element={<Home/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/product" element={<ProductOverView/>} />
        <Route path="/counter" element={<Counter/>} />
        <Route path="checkout" element={<Checkout/>}/>

</Routes>

            
        </div>
        </>
    )
}
export default Content