import { AppBar, Button, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import Link from '@mui/material/Link';
import { useContext } from 'react';
import { CartContext } from './context/CartContext';
import LogoutIcon from '@mui/icons-material/Logout';
import { useSelector } from 'react-redux';


function Header(){
  const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;
const cartCount =useSelector(store=>store.cartData.cartCount)
let {count} = useContext(CartContext) 
    return(
    <>
    <AppBar color='#E3D026' position='relative'>
        <div style={{padding:"10px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <Typography variant="h4">North Star</Typography>
        <div style={{display:"flex", gap:"25px"}}> 
             <Toolbar sx={{ gap: 4 }}>
        <Button color="inherit" sx={{ fontWeight: 'bold' }} component={Link} href="/home"> Home</Button>
        <Button color="inherit" sx={{ fontWeight: 'bold' }} component={Link} href="/about">ABOUT US</Button>
        <Button color="inherit" sx={{ fontWeight: 'bold' }} component={Link} href="/contact">Contact</Button>
      </Toolbar>

        </div>
           <div style={{gap:10,display:"flex",alignItems:"center"}}>

            <IconButton>
    <Person2OutlinedIcon fontSize='small' />

    </IconButton>
             {/* <Person2OutlinedIcon /> */}
    <IconButton component={Link} href="/checkout">
      <ShoppingCartIcon fontSize="small" />
      <CartBadge badgeContent={cartCount} color="primary" overlap="circular" />
    </IconButton>

  <IconButton>
    <MenuIcon fontSize='small' />

    </IconButton>
    <IconButton onClick={()=>localStorage.setItem("userLoginState",false)}>
    <LogoutIcon fontSize='small' />

    </IconButton>
        {/* <MenuIcon /> */}

           </div>
           
        </div>
    </AppBar>

    </>
    )
}
export default Header