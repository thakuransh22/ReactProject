import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import person1 from '../../assets/person1.jpg';
import person2 from '../../assets/person2.jpg';
import person3 from '../../assets/person3.jpg';
import person4 from '../../assets/person4.jpg';
import person5 from '../../assets/person5.jpg';
import person6 from '../../assets/person6.jpg';
import person7 from '../../assets/person7.jpg';
import person8 from '../../assets/person8.jpg';
import person9 from '../../assets/person9.jpg';
import person10 from '../../assets/person10.jpg';
import person11 from '../../assets/person11.jpg';
import person12 from '../../assets/person12.jpg';
import person13 from '../../assets/person13.jpg';
import person14 from '../../assets/person14.jpg';
import gsap from 'gsap/all';
import { ScrollTrigger } from 'gsap/all';

const agence = () => {

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    person1,
    person2,
    person3,
    person4,
    person5,
    person6,
    person7,
    person8,
    person9,
    person10,
    person11,
    person12,
    person13,
    person14,
  ]

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.to(imageDivRef.current, {

      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top-10%",
        end: "270%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          console.log(self.progress);

          const imageIndex = Math.min(
            Math.floor(self.progress * imageArray.length),
            imageArray.length - 1
          );

          console.log(imageIndex);

          imageRef.current.src = imageArray[imageIndex];
        }
      }
    })
  })



  return (
    <div>
      <div className='section1 py-1'>
        <div ref={imageDivRef} className='lg:h-[20vw] h-[30vw] lg:w-[15vw] w-[20vw] bg-red-200 absolute top-50 rounded-3xl overflow-hidden lg:left-116 left-32'>
          <img ref={imageRef} className='w-full h-full object-cover' src={person1} alt="" />
        </div>
        <div className='font-[font2]  relative'>
          <div className='lg:mt-[55vh] mt-[30vh]'>
            <h1 className='text-[19.5vw] text-center uppercase leading-[15vw] '>
              Soixan7e <br />Douze
            </h1>
          </div>
          <div className='lg:pl-[50%] pl-[10px] '>
            <p className='lg:text-5xl font-[font2] mt-10'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
          </div>
        </div>
      </div>
      <div className='section2 h-screen'>
      </div>
    </div>
  )
}

export default agence
