import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var[a,Seta]=useState()


    const SubHandler=()=>{
        Seta("React")
    }
    const InputHandler=()=>{
        Seta("Angular")
    }
    const OutputHandler=()=>{
        Seta("Next")
    }
  return (
    <div>
      <br /><br /> <h1>welcome {a}</h1>
       <Button variant= 'contained' color='secondary'onClick={SubHandler}>React</Button> &nbsp;&nbsp;
       <Button variant= 'contained' color='error'onClick={InputHandler}>Angular</Button> &nbsp;&nbsp;
       <Button variant= 'contained' color='success'onClick={OutputHandler}>Next</Button> &nbsp;&nbsp;



    </div>
  )
}

export default Name
