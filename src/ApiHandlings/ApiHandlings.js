import React from 'react'
import axios from "axios";
const ApiHandlings = () => {
const handleGet = () =>{
    try{
        console.log("clicked=============>>>>>>>")
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then(res =>{
        console.log("res=============>>>>>>>>>>",res)
    })
}
catch(err){
    console.log("error===============>>>>>>>>",err)
}
}
  
   return (
    <div>
        <h1>ApiHandlings</h1>
        <button onClick={handleGet}>Get</button>
        </div>
  )
}

export default ApiHandlings