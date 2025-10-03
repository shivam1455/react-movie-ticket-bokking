import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Ticketbookking from './Component/Ticketbookking'

function App() {
  const [count, setCount] = useState(0)

  return (
  <div>
   <Ticketbookking/>
  </div>
  )
}

export default App
