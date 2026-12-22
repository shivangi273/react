import { useState } from 'react'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  let myObj={
    username:"Valyore",
    year:2026
  }

  return (
    <>
    <h1 className ='bg-pink-400 text-black p-4 rounded-xl'>The Valyore</h1>
    <Card username="PURPLISH" />
    <Card username="PINKISH" />
    <Card username="GREENISH" />
    </>
  )
}

export default App
