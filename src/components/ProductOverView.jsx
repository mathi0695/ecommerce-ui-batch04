import { Box, Breadcrumbs, Button, InputLabel, Link, MenuItem, Rating, Select, Tab, Tabs, Typography } from '@mui/material'
import ProductImage from '../assets/product-1.png'
import * as React from 'react';
import PropTypes from 'prop-types';



function ProductOverView(){
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
    function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

    return(
        <>

        <Box sx={{display:"flex",flexDirection:"column",padding:"30px"}}>

         <Box sx={{display:"flex",justifyContent:"space-between",gap:10}}>
            <div>
        <img src={ProductImage}></img>

            </div>
            <div>
 <Breadcrumbs aria-label="breadcrumb">
  <Link underline="hover" color="inherit" href="/">
    Home
  </Link>
  <Link
    underline="hover"
    color="inherit"
    href="/material-ui/getting-started/installation/"
  >
    Shop 
  </Link>
   <Link
    underline="hover"
    color="inherit"
    href="/material-ui/getting-started/installation/"
  >
    Women 
  </Link>
   <Link
    underline="hover"
    color="primary"
    href="/material-ui/getting-started/installation/"
  >
    Shirts 
  </Link>
</Breadcrumbs>
  <Typography variant='h4' sx={{marginTop:"10px",marginBottom:"10px"}}>Plain White Shirt</Typography>

    <div style={{display:"flex",alignItems:"center",marginBottom:"20px",marginTop:"10px"}}>
        <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
        <Typography >(15)</Typography>
    </div>
    <div style={{display:"flex",gap:20,marginBottom:"30px"}}>
    <Typography variant='h4' style={{color:"gray"}}><s>$69.00</s></Typography>
    <Typography variant='h4' style={{color:'#0088CC'}}>$59.00</Typography>
    </div>
       
    <Typography sx={{color:"gray",marginBottom:"100px"}}>A classic t-shirt never goes out of style. This is our most premium collection of shirt. This plain white shirt is made up of pure cotton and has a premium finish.</Typography>

     <Select
    value={0}
    label="Select size"
      style={{ width: 200,marginBottom:"30px" }} 

  >
    <MenuItem value={0}>Select Size</MenuItem>
    <MenuItem value={28}>
     <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
    <span>Small</span>
    <span>S</span>
  </div>
  </MenuItem>
    <MenuItem value={30}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
    <span>Medium</span>
    <span>M</span>
  </div>
    </MenuItem>
    <MenuItem value={32}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
    <span>Large</span>
    <span>L</span>
  </div>
    </MenuItem>
    <MenuItem value={34}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
    <span>Extra Large</span>
    <span>XL</span>
  </div>
    </MenuItem>
  </Select>
  <Button variant="contained" style={{display:"block",marginBottom:"30px",gap:20}} size="large">Add to Cart</Button>
    <Typography><span>Category:</span><span style={{color:"gray"}}> Women, Polo, Casual</span></Typography>

  <Typography><span>Tags:</span><span style={{color:"gray"}}>Modern, Design, cotton</span> </Typography>
            </div>
        </Box>


       

  <Box sx={{ borderBottom: 1, borderColor: 'divider',marginTop:"300px"}}>
  <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
    <Tab label="Description" {...a11yProps(0)} />
    <Tab label="Reviews" {...a11yProps(1)} />
  </Tabs>
</Box>
<CustomTabPanel value={value} index={0} style={{border: 1, borderColor: 'divider'}}>
    <Box>
        <Typography variant='body2' sx={{color:"gray"}}>A key objective is engaging digital marketing customers and allowing them to interact with the brand through servicing and delivery of digital media. Information is easy to access at a fast rate through the use of digital communications. </Typography>
        <Typography variant='body2' sx={{marginTop:"30px",color:"gray"}}>Users with access to the Internet can use many digital mediums, such as Facebook, YouTube, Forums, and Email etc. Through Digital communications it creates a Multi-communication channel where information can be quickly exchanged around the world by anyone without any regard to whom they are.[28] Social segregation plays no part through social mediums due to lack of face to face communication and information being wide spread instead to a selective audience. </Typography>
    </Box>

</CustomTabPanel>
<CustomTabPanel value={value} index={1}>
Review
</CustomTabPanel>


        </Box>
       


        </>
    )
}

export default ProductOverView