import React, { useState } from 'react'

const Ustate = () => {
    const [num, setNum] =useState(0)
   const btnClick = ()=>{
        setNum(prev => (prev + 1))
        setNum(prev => (prev + 1))
        setNum(prev => (prev + 1))
    }
  return (
    <div>
        <h1>{num}</h1>
        <button onClick={btnClick}>Click me </button>
    </div>
  )
}

export default Ustate