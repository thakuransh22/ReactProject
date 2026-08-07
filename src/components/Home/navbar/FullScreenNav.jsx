import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { Timeline } from 'gsap/gsap-core.js'

const FullScreenNav = ({ onClose }) => {

    const tl = useRef();
    const fullNavLinkRef = useRef(null)
    const contentRef = useRef(null);

    const handleClose = () => {
        tl.current.eventCallback("onReverseComplete", () => {
            onClose();
        });

        tl.current.reverse();
    };


    useGSAP(() => {
        tl.current = gsap.timeline();

        tl.current.from(".stairing", {
            height: 0,
            stagger: {
                amount: -0.2
            }
        });

        tl.current.from(contentRef.current, {
            opacity: 0,
            duration: 0.2
        });

        tl.current.from(".link", {
            opacity: 0,
            rotateX: 90,
            stagger: {
                amount: 0.1
            }
        });
    });



    return (

        <div id='fullpage' className="fixed inset-0 z-[9999] text-white bg-white overflow-x-hidden ">

            {/* stairs  */}
            <div className='h-screen w-full fixed'>
                <div className='h-full w-full flex '>
                    <div className=' stairing h-full w-1/5 bg-black' ></div>
                    <div className=' stairing h-full w-1/5 bg-black' ></div>
                    <div className=' stairing h-full w-1/5 bg-black' ></div>
                    <div className=' stairing h-full w-1/5 bg-black' ></div>
                    <div className=' stairing h-full w-1/5 bg-black' ></div>
                </div>
            </div>


            <div ref={contentRef} className='relative '>
                {/* header  */}
                <div className='navHeader flex w-full justify-between p-5 items-start'>

                    {/* logo */}
                    <div className='p-4'>
                        <div className='bg-red w-23'>
                            <svg className='w-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                                <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                            </svg>
                        </div>
                    </div>

                    {/* CloseIcon */}
                    <div onClick={handleClose} className=' h-24 w-28 cursor-pointer'>
                        <div className='cross h-43 w-1 -rotate-46 origin-top absolute bg-white'></div>
                        <div className='cross h-43 w-1 right-0 rotate-46 origin-top absolute bg-white'></div>
                    </div>
                </div>

                {/* links */}
                <div id='links' className='cursor-pointer py-10 lg:mt-1 mt-50'>
                    <div className='link origin-top relative border-t-1 border-white'>
                        <h1 className='font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Projects</h1>
                        <div className='moveLink text-black absolute flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Voir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Voir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                            </div>
                            <div className='moveX flex  items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Voir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Voir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-t-1 border-white'>
                        <h1 className='font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>agence</h1>
                        <div className='moveLink text-black absolute flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Savoir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/A_table/header_theme.jpg?w=1920&s=3c4245e0fadf862dd1f63b77d0d4ab44" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Savoir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/A_table/expoB.jpg?w=1920&s=cf1a436296ce0388d1703d8c3781f55e" alt="" />
                            </div>
                            <div className='moveX flex  items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Savoir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/A_table/header_theme.jpg?w=1920&s=3c4245e0fadf862dd1f63b77d0d4ab44" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Tout Savoir</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/caseStudies/A_table/expoB.jpg?w=1920&s=cf1a436296ce0388d1703d8c3781f55e" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-t-1 border-white'>
                        <h1 className='font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>contact</h1>
                        <div className='moveLink text-black absolute flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Envoyer un fax</h2>
                                <svg href="https://k72.caassets/images/sprite.svg#heart" className='h-22 rounded-full shrink-0 w-60 object-cover' role="presentation" alt="" aria-hidden="true"></svg>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Envoyer un fax</h2>
                                <svg href="https://k72.caassets/images/sprite.svg#heart" className='h-22 rounded-full shrink-0 w-60 object-cover' role="presentation" alt="" aria-hidden="true"></svg>
                            </div>
                            <div className='moveX flex  items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Envoyer un fax</h2>
                                <svg href="https://k72.caassets/images/sprite.svg#heart" className='h-22 rounded-full shrink-0 w-60 object-cover' role="presentation" alt="" aria-hidden="true"></svg>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>Pour Envoyer un fax</h2>
                                <svg href="https://k72.caassets/images/sprite.svg#heart" className='h-22 rounded-full shrink-0 w-60 object-cover' role="presentation" alt="" aria-hidden="true"></svg>
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-y-1 border-white'>
                        <h1 className='font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>blogue</h1>
                        <div className='moveLink text-black absolute flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>lire les articles</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>lire les articles</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&amp;h=290&amp;s=4f8134f04fe18db7382b99cec63c95f5" alt="" />
                            </div>
                            <div className='moveX flex  items-center'>
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>lire les articles</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] text-[7.5vw] leading-[0.9] pt-1 uppercase text-center'>lire les articles</h2>
                                <img className='h-22 rounded-full shrink-0 w-60 object-cover' src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&amp;h=290&amp;s=4f8134f04fe18db7382b99cec63c95f5" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default FullScreenNav