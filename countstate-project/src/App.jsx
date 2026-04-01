import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Products from "./Products"
import './Products.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Products/>
   </div>
  )
}

export default App
