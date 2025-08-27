import React, { useState } from 'react'

const Task9= () => {
    const[value,setValue]=useState("");
    const handleChange=(e)=>{
        setValue(e.target.value);
    }
  return (
    <div>
        <center>
        <input type="textbox" onChange={handleChange}></input>
        <h1>{value}</h1>
        </center>
    </div>
  )
}

export default Task9