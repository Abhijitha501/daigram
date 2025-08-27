import React from 'react'
import Login from '../Login/Login'
import Signup from '../Signup/Signup'
import Home from '../Home/Home'
import { BrowserRouter,Routes, Route } from 'react-router-dom';
const Configuration = () => {
  return (
    <div>
<BrowserRouter>
<Routes>
    <Route path="/" element={<Login/>}></Route>
    <Route path="/Signup" element={<Signup/>}></Route>
    <Route path="/Home" element={<Home/>}></Route>
</Routes>
</BrowserRouter>
    </div>
  )
}

export default Configuration