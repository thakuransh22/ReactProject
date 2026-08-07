import React from 'react'
import Homeherotext from '../components/Home/Homeherotext'
import Homebottomtext from '../components/Home/Homebottomtext'
import BackgroundVideo from '../components/Home/BackgroundVideo'

const home = () => {
  return (
    <div>
        <div className='h-screen w-screen fixed'>
            <BackgroundVideo />
        </div> 
        <div className='h-screen w-screen relative flex flex-col justify-between overflow-hidden pb-2'>
            <Homeherotext />
            <Homebottomtext />
        </div>
    </div>
  )
}

export default home 

