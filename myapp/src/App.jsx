import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Login from './component/Login'
import SignUp from './component/signup'
import Navbar from './component/Navbar'
import { Route, Routes } from 'react-router-dom'
import StateBasics from './component/StateBasics'
import Name from './component/Name'
import Api from './component/Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Navbar/>
      <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={<SignUp/>}/>
    <Route path="/state" element={<StateBasics/>}/>
    <Route path="/Athira" element={<Name/>}/>
    <Route path="/api" element={<Api/>}/>
      </Routes>
      
      
  
</>
  )
}

export default App
