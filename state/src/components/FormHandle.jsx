import React from 'react'
import '../index.css'
const FormHandle = () => {
  
     const submtHandler = (e)=> {
      e.preventDefault()
      console.log('form submtted successfully !')
     }
  return (
    <div>
        <form onSubmit={(e) => {
          submtHandler(e)
        }} >
            <input type="text" placeholder='enter your text herer' />
        <button >Submit</button>
        </form>
    </div>

  )
}

export default FormHandle