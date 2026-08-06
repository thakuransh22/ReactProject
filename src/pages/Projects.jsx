import React from 'react'
import ProjectCards from '../components/Home/projects/ProjectCards'
import gsap, { ScrollTrigger } from 'gsap/all';
import { useGSAP } from '@gsap/react';

const projects = () => {

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function(){
    gsap.from('.hero',{
      height:0,
      stagger:{
        amount:0.5
      },
      scrollTrigger:{
        trigger:'.lol',
        markers:true,
        start:'top 100%',
        end:'top -150%',
        scrub:true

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
    <div>

      {/* text  */}
      <div className='pt-[45vh]'>
        <h2 className='font-[font2] text-[9vw] uppercase'>Projets</h2>
      </div>

      {/* // section-1  */}
      <div className='-mt-10 lol'>
        {projects.map(function (elem, idx) {
          return <div key={idx} className='hero w-full h-[850px] mb-4 flex gap-4'>
            <ProjectCards image1={elem.image1} image2={elem.image2} />
          </div>
        })}
      </div>

    </div>
  )
}

export default projects
