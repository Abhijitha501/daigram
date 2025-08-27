import React, { useState } from 'react'

const Hooks1 = () => {
    const[update,setUpdate]=useState(0);
    const handleadd=()=>{
        setUpdate(update+1);
    }  
  return (
    <div>
        <center>
            <button onClick={handleadd}>+</button><br></br>
            <h1>{update}</h1><br></br>
            <button onClick={()=>setUpdate(update-1)}>-</button>
        </center>
    </div>
  )
}

export default Hooks1