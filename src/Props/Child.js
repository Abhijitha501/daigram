import React from 'react'


const Child = (props) => {
  return (
    <div>
        <h1 className='head'>This is Child</h1>
        <h1 className='cont'>{props.document1}</h1>
    </div>
  )
}

export default Child