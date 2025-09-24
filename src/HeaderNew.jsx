import { AppBar, Button, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
function Header(){
    return(
    <>
    <AppBar color='#E3D026' position='relative'>
        <div style={{padding:"10px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <Typography variant="h4">North Star</Typography>
        <div style={{display:"flex", gap:"25px"}}> 
             <Toolbar sx={{ gap: 4 }}>
        <Button color="inherit" sx={{ fontWeight: 'bold' }}>HOME</Button>
        <Button color="inherit" sx={{ fontWeight: 'bold' }}>ABOUT US</Button>
        <Button color="inherit" sx={{ fontWeight: 'bold' }}>CONTACT</Button>
      </Toolbar>

        </div>
           <div style={{gap:10,display:"flex"}}>
             <Person2OutlinedIcon color='primary'/>
        <MenuIcon color='primary'/>
        <ShoppingBagIcon color='primary' />

           </div>
           
        </div>
    </AppBar>

    </>
    )
}
export default Header