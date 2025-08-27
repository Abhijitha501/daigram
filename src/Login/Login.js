import React from 'react'

import './Login.css'

const Login = () =>{ 
    
  
  return (
    <>

<body style={{display:'flex',justifyContent:'center',alignItems:'center',
  margin:'0',height:'100vh'}}> 
   <div class="loginform">
        <h2 style={{color:'black'}}>LOGIN PAGE </h2>
        
        <div class="form-list">
            <label>Username:</label>
            <input type="text" placeholder="Username"></input>
        </div>

        <div class="form-list">
            <label>Password:</label>
            <input type="password" placeholder="Password"></input>
        </div>
        <button >LOGIN</button><br></br>
       
    </div>
    </body>
    </>
  )
}
export default Login
