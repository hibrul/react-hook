import React, { useEffect, useState } from 'react'

const NumEffect = () => {
    const [counts, setCounts]= useState(0)

    useEffect(()=>{
        setTimeout(()=>{
            setCounts(counts=>counts+1)
        }, 1000)
    })
  return (
    <div>
      <h2>This is a timer {counts}</h2>
    </div>
  )
}

export default NumEffect
