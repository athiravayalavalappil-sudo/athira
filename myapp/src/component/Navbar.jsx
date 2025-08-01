import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link, Links } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <h1>My App</h1>
          <Link to="/login">
          <Button variant ="contained">Login</Button> 
          </Link>&nbsp;&nbsp;


          <Link to="/">
          <Button variant ="contained">SignUp</Button>
          </Link>&nbsp;&nbsp;

           <Link to="/ state">
          <Button variant ="contained">StateBasics</Button>
          </Link>&nbsp;&nbsp;
          
            <Link to="/ Athira">
          <Button variant ="contained">Athira</Button>
          </Link>&nbsp;&nbsp;


          <Link to="/api">
          <Button variant ="contained">Api</Button>
          </Link>&nbsp;&nbsp;
          
            
        </Toolbar>
        </AppBar>
        <br /><br /><br />
    

    </div>
  )
}

export default Navbar
