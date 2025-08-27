
import React, { useState} from 'react'

const Check = () => {
    const [status,setstatus] = useState(false)
    const handleOn = () =>{
        setstatus(!status)

    }
  return (
    <div>
        {status && <h1>ON </h1>}
        <button onClick={handleOn}>0 1</button>
        </div>
  );
}

export default Check