import React from 'react'

function Funct() {
  // function btn(){
  //   console.log("clicked btn ! ")
  // }
  // function mouseEnter(){
  //   console.log("mouse enter hua hai")
  // }
  function inputChange(){
    console.log('user is typing...');
  }
  return (
    <div>
      {/* <button onMouseEnter={mouseEnter} onClick={btn}>Click me !</button> */}
      {/* <button onClick={function(){console.log('hello gyus !')}}>Click here</button> */}
      {/* <input onChange={inputChange} type="text" placeholder='enter name ' /> */}
      <div onMouseMove={(elem) => {
        console.log(elem.clientY);
      }} className='box'></div>
    </div>
  )
}

export default Funct