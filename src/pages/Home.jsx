import React from 'react'
import Homevideo from '../components/Home/homevideo'
import Homeherotext from '../components/Home/homeherotext'
import Homebottomtext from '../components/Home/homebottomtext'

const home = () => {
  return (
    <div>
        <div className='h-screen w-screen fixed'>
            <Homevideo/>
        </div> 
        <div className='h-screen w-screen relative flex flex-col justify-between overflow-hidden pb-2'>
            <Homeherotext />
            <Homebottomtext />
        </div>
    </div>
  )
}

export default home 
