import { Button, TextField } from '@mui/material'
import React from 'react'

const SignUp = () => {
  return (
    <div>
      <h1>Sign up page</h1>
      <TextField label="name" variant="outlined"/>
      <TextField label="age" variant="outlined"/> <br /> <br />
      <TextField label="phone" variant="outlined"/>
      <TextField label="password" variant="outlined"/> <br /> <br />
      <Button variant="contained">signup</Button>
    </div>
  )
}

export default SignUp

