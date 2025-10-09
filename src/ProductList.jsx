import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
function ProductList({productDetails}){
    function handleClick(){
    }
return(
    <>
    <Card sx={{ maxWidth: 345 }} onClick={handleClick}>
      <CardMedia
        sx={{ height: 340 }}
        image={productDetails.image}
        title={productDetails.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {productDetails.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'blue' }}>
            {productDetails.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Add to Cart</Button>
      </CardActions>
    </Card>
    </>
)
}

export default ProductList