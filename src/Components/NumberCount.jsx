import React, { useState } from 'react'

const NumberCount = () => {
    
    const [count, setCount] = useState(0);

    const clicks = ()=>{
        setCount(count-1)
    };
    const increement = ()=>{
      setCount(count=>count+1)
      setCount(count=>count+1)
      setCount(count=>count+1)
      setCount(count=>count+1)
    }
  return (
    <div>
        <h1>Count {count} </h1>
        <button onClick={clicks}>click</button>
        <button onClick={increement}>Add 4</button>
    </div>
  )
}

export default NumberCount
