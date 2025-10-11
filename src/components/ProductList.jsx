import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useDispatch, useSelector } from 'react-redux';
import { addCart, cartIncrease } from '../redux/cart/reducer';
function ProductList({productDetails}){

  const cartCount =useSelector(store=>store.cartData.cartCount)
  const cartData = useSelector(store=>store.cartData.productDetails)
  const dispatch = useDispatch()
  // console.log("Cart Count",cartCount)
  // console.log("Cart Data",cartData)
    function handleClick(){
      // console.log("Data",productDetails)
      dispatch(cartIncrease())
      dispatch(addCart(productDetails))

    }
    function handleCardClick(){
    }
return(
    <>
    <Card sx={{ maxWidth: 345 }} onClick={handleCardClick}>
      <CardMedia
        sx={{ height: 340 }}
        image={productDetails.image}
        title={productDetails.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {productDetails.title}
        </Typography>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <Typography variant="body2" sx={{ color: 'blue' }}>
            {productDetails.price}
        </Typography>
        <CardActions>
        <Button size="small" onClick={handleClick}>Add to Cart</Button>
      </CardActions>
        </div>
        
      </CardContent>
      
    </Card>
    </>
)
}

export default ProductList