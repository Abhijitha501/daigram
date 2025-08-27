import React from 'react'

const Taskchild = (props) => {
  return (
    <div>
        <h1>{props.Fn}</h1>
        <h1>{props.Ln}</h1>
        <h1>{props.Rn}</h1>
        <h1>{props.Dt}</h1>
    </div>
  )
}

export default Taskchild