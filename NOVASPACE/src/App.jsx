import { useState } from 'react'
import Navbar from './components/NavBar'
import { Hero } from './sections/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-[#070B18]'>
      <Navbar/>
      <Hero/>
    </div>
  )
}

export default App
