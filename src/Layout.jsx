import Content from "./Content"
import Footer from "./Footer"
import Header from "./HeaderNew"
import Home from "./Home"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';


function Layout(){
    return (<>
    <div style={{display:"flex",flexDirection:"column",minHeight:"100dvh"}}>

          
    <Header />
    <div style={{flexGrow:1}}>    
        <Content  />
    </div>
    <Footer/>
    </div>
    
    </>)
}
export default Layout