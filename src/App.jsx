import {Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/agence'
import Projects from './pages/Projects'
import Navbar from './components/Home/navbar/Navbar'
import FullScreenNav from './components/Home/navbar/FullScreenNav'
import { useState } from 'react'
const App = () => {

  const [open, setOpen] = useState(false);

  return (
    <div className='text-white'>
      <Navbar setOpen={setOpen} />
      {open && (
        <FullScreenNav onClose={() => setOpen(false)} />
      )}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Agence' element={<Agence />} />
        <Route path='/Projects' element={<Projects />} />
      </Routes>
    </div>
  )
}
export default App
