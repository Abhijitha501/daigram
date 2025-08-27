import React from 'react'
import axios from 'axios'
const DummyApi = () => {
  
    const handle=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res =>{
            console.log("response============",res)
        })
    }
  return (
    <div>
        <h1>Welcome to API Handling</h1>
        <button onClick={handle}>Get</button>
    </div>
  )
}

export default DummyApi