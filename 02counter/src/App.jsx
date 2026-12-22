import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [counter,setcounter]=useState(15)
//ye jo let me hook use kiya gya h uska kam hai vo jab hum value update krenge 
//to set counter jaha jaha counter hoga vo har jagah update kr dega

  // let counter=15
  const addValue= ()=>{
    // counter=counter+1
    setcounter(counter+1)
   
  }

  const removeValue = ()=>{
    setcounter((counter)=Math.max(0,counter-1))
  }


  return (
    <>
    <h1>chai aur react </h1>
    <h2>counter value:{counter}</h2>
    <button
    onClick={addValue}
    >Add value{counter}</button>
    <br />
    <button
      onClick={removeValue}
      >removeValue{counter}
    </button>
    <p>footer:{counter}</p>
    </>
   )
}

export default App
