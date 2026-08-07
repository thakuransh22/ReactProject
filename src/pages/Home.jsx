import React from 'react'
import Homevideo from '../components/Home/Homevideo'
import Homevideoo from '../components/Home/HomeVideoo'
import Homeherotext from '../components/Home/Homeherotext'
import Homebottomtext from '../components/Home/Homebottomtext'

const home = () => {
  return (
    <div>
        <div className='h-screen w-screen fixed'>
            <Homevideoo />
        </div> 
        <div className='h-screen w-screen relative flex flex-col justify-between overflow-hidden pb-2'>
            <Homeherotext />
            <Homebottomtext />
        </div>
    </div>
  )
}

export default home 
