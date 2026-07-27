import React from 'react'
import Homevideo from './homevideo'

const homeherotext = () => {
    return (
        <div className=' pt-5 text-center'>
            <div className='uppercase text-[9.5vw] justify-center flex items-start leading-[8vw]'>
                The spark for
            </div>
            <div className='uppercase text-[9.5vw] justify-center flex items-start  leading-[8vw]'>all
                <div className='h-[7.5vw] w-[16vw] mt-3 ml-4 mr-4 rounded-[50px] overflow-hidden  relative shrink-0'>
                    <Homevideo />
                </div>
                things
            </div>
            <div className='uppercase text-[9.5vw] justify-center flex items-start leading-[8vw]'>
                creative
            </div>
        </div>
    )
}

export default homeherotext
