import ProductCard from "./ProductCard";

function ProductList(){

    //TODO go to database fetch all the data and set it in state

    let product1 = {
        image:"https://m.media-amazon.com/images/I/41UC0ARSbRL._SY300_SX300_QL70_FMwebp_.jpg",
        title:"Samsung galaxy",
        price:10000
    }


    let product2={
        image:"https://m.media-amazon.com/images/I/31A-AWx8PLL._SX342_SY445_QL70_FMwebp_.jpg",
        title:"iphone 17",
        price:100000
    }
      let product3={
        image:"https://m.media-amazon.com/images/I/31A-AWx8PLL._SX342_SY445_QL70_FMwebp_.jpg",
        title:"iphone 17",
        price:100000
    }

    let productList = [product1,product2,product3,product3,product3,product3]

    return(
    <>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",maxWidth:"1300px",margin:"auto"}}>

        {productList.map((item)=>{
            return(<ProductCard product={item}/>)
        })}
        
        
    </div>
    

    </>)
}
export default ProductList;