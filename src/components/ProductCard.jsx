import { Button, Card, CardContent, CardMedia, Typography } from "@mui/material"

function ProductCard({product}){
    return(<>
    <Card style={{maxWidth:"295px"}}>
        <CardMedia
        component="img"
        alt="product image"
        image={product.image}
      />
        <CardContent>

            <Typography>
               {product.title}
            </Typography>
            <Typography>
               {product.price}
            </Typography>
            <Button >
                Add to card
            </Button>

        </CardContent>
    </Card>


    </>)
}
export default ProductCard
