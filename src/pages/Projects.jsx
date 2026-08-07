import React from 'react'
import ProjectCards from '../components/Home/projects/ProjectCards'
import gsap, { ScrollTrigger } from 'gsap/all';
import { useGSAP } from '@gsap/react';

const projects = () => {

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: 30,
      stagger: {
        amount: 0.1,
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true

      }
    })
  })

  const projects = [
    {
      image1: 'https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b',
      image2: 'https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c'
    },
    {
      image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
      image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
    },
    {
      image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
      image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
    },
  ]
  return (
    <>
      <div>

        {/* text  */}
        <div className='lg:pt-[45vh] pt-[20vh]'>
          <h2 className='font-[font2] lg:text-[9vw] text-7xl uppercase'>Projets</h2>
        </div>

        {/* // section-1  */}
        <div className='-lg:mt-10 lol lg:mb-50'>
          {projects.map(function (elem, idx) {
            return <div key={idx} className='hero w-full lg:h-[500px] h-[500px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
              <ProjectCards image1={elem.image1} image2={elem.image2} />
            </div>
          })}
        </div>

      </div>
    </>
  )
}

export default projects
