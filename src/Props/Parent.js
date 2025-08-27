import React from 'react'
import Child from './Child'


const Parent = () => {
    var property="land";
    var property1="car";

    const style = {
      backgroundColor: "lightblue", 
        padding: "20px", 
        borderRadius: "8px"
    };
  return (
    <div style={style}>
        <h1 className='head'>This is parent</h1>
        <Child document ={property} document1={property1}/>
    </div>
  )
}

export default Parent