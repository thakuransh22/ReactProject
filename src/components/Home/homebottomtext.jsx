import React from 'react'
import {Link} from 'react-router-dom'

const homebottomtext = () => {
  return (
    <div className='flex item-center justify-center '>
      <Link to='/Agence' className='text-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[5vw] uppercase border-3 rounded-full px-6 py-3 '>Agences</Link>
      <Link to='/Projects' className='text-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[5vw] uppercase border-3 rounded-full px-6 py-3 '>Projects</Link>
    </div>
  )
}

export default homebottomtext
