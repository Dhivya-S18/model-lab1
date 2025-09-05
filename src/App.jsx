import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //const [count, setCount] = useState(0)
  //const []=from
  console.log(form)
  return (
    <>
    <div id='form'>
      <form id="loginform">
         <input type='text'>Enter the name</input>
         <input type='number'>Enter your age</input>
         <button onClick={()=> submit}>submitted sucessfully</button>
      </form>
      </div>
    </>
  )
}

export default App
