import { TextField, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import PaymentGateWayImage from './assets/payments.png'


function Footer(){

    return(
        <>
        <Box  sx={{ p: 2 ,background:"#F5F5F5",minHeight:"300px",paddingTop:"60px",paddingLeft:"60px",paddingRight:"60px"}}>
            <div style={{display:"flex",flexDirection:"row",justifyContent:"space-between"}}>
          <div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",marginBottom:"20px",gap:5}}> 
                <Typography variant='overline' style={{fontWeight:'bold',marginBottom:"20px"}}>COMPANY INFO</Typography>
                <Typography variant='body2'>About Us</Typography>
                <Typography variant='body2'>Latest Posts</Typography>
                <Typography variant='body2'>Contact Us</Typography>
                <Typography variant='body2'>Shop</Typography>
            </div>

            <div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",marginBottom:"20px",gap:5}}> 
                <Typography variant='overline' style={{fontWeight:'bold',marginBottom:"20px"}}>HELP LINKS</Typography>
                <Typography variant='body2'>Tracking</Typography>
                <Typography variant='body2'>Order Status</Typography>
                <Typography variant='body2'>Delivery</Typography>
                <Typography variant='body2'>Shipping Info</Typography>
                <Typography variant='body2'>FAQ</Typography>
            </div>

            <div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",marginBottom:"20px",gap:5}}> 
                <Typography variant='overline' style={{fontWeight:'bold',marginBottom:"20px"}}>USEFUL LINKS</Typography>
                <Typography variant='body2'>Special Offers</Typography>
                <Typography variant='body2'>Gift Cards</Typography>
                <Typography variant='body2'>Advertising</Typography>
                <Typography variant='body2'>Term of Use</Typography>
            </div>

            <div style={{display:"flex",flexDirection:"column",marginBottom:"20px"}}> 
                <Typography variant='overline' style={{fontWeight:'bold',marginBottom:"20px"}}>GET IN THE KNOW</Typography>
                <div style={{display:"flex"}}>
              <TextField id="standard-basic" label="Enter email" variant="standard" type='email'/><ArrowForwardIosIcon sx={{ fontSize: 20 ,marginTop:2.5}}/>

                </div>

            </div>
            </div>
            <div style={{marginTop:"100px"}}>
             <hr/>
            </div>
            <div>
                <Box sx={{p:2,display:"flex",justifyContent:"space-between"}}>
                    <div>
                <Typography variant='p' style={{display:"block"}}>© 2020 NorthStar eCommerce</Typography>
                <Typography variant='p'>Privacy PolicyTerms & Conditions</Typography>
                    </div>
                    <div>
                        <img src={PaymentGateWayImage}></img>
                    </div>

                </Box>
            </div>
          

        </Box>
        </>

    )
}

export default Footer