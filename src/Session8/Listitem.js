import React from 'react'

const Listitem = (props) => {
  return (
    <div>
        <h2>Listitem component</h2>
        <h2>order list</h2>
        <ol>
            {
                props.data1.map((value,index)=>(<li key={index}>{value}</li>))
            }
        </ol>

        <h2>unOrder list</h2>
        <ol>
            {
                props.data2.map((value,index)=>(<li key={index}>{value}</li>))
            }
        </ol>
    </div>
  )
}

export default Listitem