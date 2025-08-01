import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
    var[name,SetName]=useState  ("athira")
    var[a,Seta]=useState()
    

    const inputHandler=(e)=>{
        console.log(e.target.value)
        SetName(e.target.value)

    }
    const subhandeler=()=>{
        Seta(name)
    }
  return (
    <div>
       <br /><br /><br /> <h1>hello {a}</h1>
      <TextField variant='outlined' onChange={ inputHandler}/><br></br>


      <Button variant='Contained' onClick={subhandeler}>submit</Button><br /><br />
    </div>
  )
}

export default StateBasics
