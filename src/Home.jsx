
import HomeImage from './assets/Hero.png'
import ProductList from './components/ProductList'
import PlainWhiteShirt from './assets/item_one.png'
import DenimJacket from './assets/item_two.png'
import BlackPoloShirt from './assets/item_three.png'
import BlueSweatShirt from './assets/item_four.png'
import BluePlainShirt from './assets/item_five.png'
import DarkBlueShirt from './assets/item_six.png'
import OutCastTshirt from './assets/item_seven.png'
import PoloPlainShirt from './assets/item_eight.png'

function Home(){

    let productDetails=[
        {
            title:"Plain White Shirt",
            image:PlainWhiteShirt,
            price:"$ 29.00"
        },
        {
            title:"Denim Jacket",
            image:DenimJacket,
            price:"$ 69.00"
        },
        {
            title:"Black Polo Shirt",
            image:BlackPoloShirt,
            price:"$ 49.00"
        },
        {
            title:"Blue Sweatshirt",
            image:BlueSweatShirt,
            price:"$ 79.00"
        },
        {
            title:"Blue Plain Shirt",
            image:BluePlainShirt,
            price:"$ 49.00"
        },
        {
            title:"Dark Blue Shirt",
            image:DarkBlueShirt,
            price:"$ 89.00"
        },
        {
            title:"Outcast T Shirt",
            image:OutCastTshirt,
            price:"$ 19.00"
        },
        {
            title:"Polo Plain Shirt",
            image:PoloPlainShirt,
            price:"$ 29.00"
        }

    ]

    return(
        <>
        <div style={{display:"flex",flexDirection:"column"}}>
        <img src={HomeImage} style={{width:"100%",height:"600px"}}></img>
        <div style={{margin:"20px"}}>
            <h1  style={{display:"flex",justifyContent:"center",fontFamily:"inter"}}>Discover NEW Arrivals</h1>
            <p style={{display:"flex",justifyContent:"center"}}>Recently added shirts!</p>
            <div style={{ display: "grid",gridTemplateColumns: "repeat(auto-fill, minmax(355px, 1fr))",gap: "20px",padding: "20px",margin:"30px"}}>
                {productDetails.map((item)=>{
                    return (<ProductList productDetails={item}/>)

                })}
        
    
            </div>

        </div>
        </div>
        </>
    )
}

export default Home