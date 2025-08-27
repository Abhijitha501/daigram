import React from 'react'
import Listitem from './Listitem'

const Arrayitem = () => {
    const arr3=[1,2,3,4,5,6,7,8,9,0]
    const arr4=["welcome","to","skcet"]
  return (
    <div style={{background:"violet"}}>
        <h2 style={{color:"red",textAlign:'center'}}>Arrayitem component</h2>
        <Listitem data1={arr3} data2={arr4}/>
    </div>
  )
}

export default Arrayitem