
import React from 'react'

import './Signup.css'
const Signup = () => {
    
  return (
    <>
<div style={{display:'flex',justifyContent:'center',alignItems:'center',margin:0,height:'100vh'}}> 
<div class="signupform">
        <h2 style={{color:'black'}}> SIGN UP PAGE</h2>

        <div class="form-list">
            <label>Username:</label>
            <input type="text" placeholder='Username'></input>
        </div>

        <div class="form-list">
            <label>Email id:</label>
            <input type="text"placeholder='Email id'></input>
        </div>

        <div class="form-list">
            <label>Mobile number:</label>
            <input type="number"placeholder='mobile number'></input>
        </div>

        <div class="form-list">
            <label>Password:</label>
            <input type="password" placeholder='password'></input>
        </div>
        <button>REGISTER</button>
    </div>
    </div>
    </>
  )
}
export default Signup