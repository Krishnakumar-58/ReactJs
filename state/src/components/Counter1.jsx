import React, { useState } from 'react'

const Counter1 = () => {

    const [num, setNum] = useState(0)

    function increaseNum(){
        setNum(num+1)
    }
    function decreaseNum(){
        setNum(num-1)
    }
    function jumpNum(){
        setNum(num+5)
    }
  return (
    <div>
        <h1>{num}</h1>
        <button onClick={increaseNum}>Encrease</button>
        <button onClick={decreaseNum}>Decrease</button>
        <button onClick={jumpNum}>Encrease +5</button>
    </div>
  )
}

export default Counter1