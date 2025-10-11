import { Breadcrumbs, Typography,Table, TableBody, TableCell, TableRow, IconButton, Button } from "@mui/material"
import { Link } from  '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import { useSelector } from "react-redux";

function Checkout(){
  const cartData = useSelector(store=>store.cartData.productDetails)
console.log("Cart Data",cartData)
  let cartList =[
    {
      title:"Plain White Shirt",
      price:59.00,
      quantity:1,
    },
    {
      title:"Outcast T Shirt",
      price:79.00,
      quantity:8,
    },

  ]
const subtotal = cartList.reduce((acc, item) => {
  return acc + item.price * item.quantity;
}, 0);
    function ListCartItem({cartList}){
        return(
            <>
       <TableRow>
      <TableCell><IconButton><CloseIcon/></IconButton></TableCell>
      <TableCell><Typography>{cartList.title}</Typography></TableCell>
      <TableCell><Typography>$ {cartList.price}</Typography></TableCell>
      <TableCell><Typography variant="span" sx={{border:"solid gray 2px",padding:"10px",margin:"10px"}}>{cartList.quantity}</Typography></TableCell>
      <TableCell><Typography>$ {cartList.price * cartList.quantity}</Typography></TableCell>
    </TableRow>
            </>
        )
    }

    return( 
        <>
        <div style={{margin:"30px"}}>
<Breadcrumbs aria-label="breadcrumb">
  <Link underline="hover" color="inherit" href="/">
    Home
  </Link>
   <Link
    underline="hover"
    color="primary"
    href="/checkout"
  >
    Shopping Cart 
  </Link>
</Breadcrumbs>
<div style={{margin:"20px"}}>

{/* <table style={{width:"100%",margin:"20px"}}>
    <tbody>
        <tr>
        <td></td>
        <td><Typography>Product</Typography></td>
        <td><Typography>Price</Typography></td>
        <td><Typography>Quantity</Typography></td>
        <td><Typography>Total</Typography></td>
    </tr>
      <tr>
        <td>opo</td>
        <td><Typography>Product</Typography></td>
        <td><Typography>Price</Typography></td>
        <td><Typography>Quantity</Typography></td>
        <td><Typography>Total</Typography></td>
    </tr>
    </tbody> 
</table> */}

<Table>
  <TableBody>
    <TableRow>
      <TableCell></TableCell>
      <TableCell><Typography variant="h5" sx={{fontFamily:"monospace"}}>Product</Typography></TableCell>
      <TableCell><Typography variant="h5" sx={{fontFamily:"monospace"}}>Price</Typography></TableCell>
      <TableCell><Typography variant="h5" sx={{fontFamily:"monospace"}}>Quantity</Typography></TableCell>
      <TableCell><Typography variant="h5" sx={{fontFamily:"monospace"}}>Total</Typography></TableCell>
    </TableRow>
{/* 
    <TableRow>
      <TableCell><IconButton><CloseIcon/></IconButton></TableCell>
      <TableCell><Typography>Product</Typography></TableCell>
      <TableCell><Typography>Price</Typography></TableCell>
      <TableCell><Typography>Quantity</Typography></TableCell>
      <TableCell><Typography>Total</Typography></TableCell>
    </TableRow> */}
    {/* <ListCartItem cartList={cartList}/>
    <ListCartItem cartList={cartList}/> */}
    {cartList.map((item)=>{
      return <ListCartItem cartList={item}/>
    })}

  </TableBody>
</Table>
<Typography variant="h4" sx={{marginTop:"70px"}}>Cart Totals</Typography>
<div style={{maxWidth:"50%"}}>
    <Table>
  <TableBody>
    <TableRow>
      <TableCell><Typography variant="body2" sx={{color:"gray"}}>Subtotal</Typography></TableCell>
      <TableCell><Typography variant="overline" >${subtotal.toFixed(2)}</Typography></TableCell>
    </TableRow>
     <TableRow>
      <TableCell><Typography variant="body2" sx={{color:"gray"}}>Shipping Free</Typography></TableCell>
      <TableCell><Typography variant="overline">Free!!!</Typography></TableCell>
    </TableRow>
     <TableRow>
      <TableCell><Typography variant="body2" sx={{fontWeight: "bold"}} >Total</Typography></TableCell>
      <TableCell><Typography variant="overline"  >${subtotal.toFixed(2)}</Typography></TableCell>
    </TableRow>
  </TableBody>
</Table>
</div>

<Button variant="contained" color="success"  sx={{
    marginTop: "80px",
    backgroundColor: "#D6763C",
    color: "white",
    fontSize: "1.1rem",
    padding: "12px 28px",
    "&:hover": {
      backgroundColor: "#e69500", // darker orange on hover
    },
  }}>Proceed to Checkout</Button>    
    
    

</div>
        </div>


        </>
    )
    
}
export default Checkout