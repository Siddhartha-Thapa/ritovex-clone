import {motion , useScroll, useTransform} from 'framer-motion'
import { useRef } from 'react'
import pone from '../assets/port1.jpg'
import ptwo from '../assets/port2.jpg'
import pthree from '../assets/port3.jpg'
const Portfolio =()=>{
      const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'], // Tracks scroll progress from when the top of the section hits the top of the viewport to when the bottom of the section leaves the bottom
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']); // Adjust the -75% based on your content width
    return(
        <>
        <motion.div
              className="md:h-screen mt-30 h-30"
              initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.5 }} // Trigger options
              transition={{ duration: 0.8 }}
          >
           <div className="text-sm flex justify-center">
            <div className="bg-gray-100 w-20 flex justify-center rounded-md">Portfolio</div>
           </div>
           <div className='flex justify-center text-5xl font-bold mt-5'>
            Explore Our Real Woks
           </div>
           <div ref={containerRef} className="md:h-[300vh] md:relative ">
                <div  className="md:sticky md:top-0 md:h-screen md:overflow-visible">
                     <motion.div 
                    style={{ x }} 
                    // Use Tailwind classes for styling (flexbox layout, spacing, etc.)
                    className=" p-10 h-full items-center " 
                    >
                        <div className='md:flex  md:gap-20 md:h-screen h-50'>

                        <div className=' md:grid md:grid-rows-2 md:shrink-0'>
                            <div>
                            <img className='w-150 h-100 md:w-200 md:h-150 hover:w-215 duration-700 hover:h-155 rounded-2xl cursor-pointer' src={pone} alt="" />
                            </div>
                             <div className='md:mt-80 ml-5 md:grid md:grid-rows-2'>
                                <div className='text-2xl font-bold'>
                                MedTrack Healthcare App
                                </div>
                                <div className='mt-3 md:mt-9 font-medium text-gray-500'>
                                    Doctor-patient communication with secure messaging and appointment tracking.
                                </div>
                            </div>
                        </div>
                        <div className='md:grid md:grid-rows-2 md:shrink-0'>
                            <div>
                            <img className='w-150 h-100 md:w-200 md:h-150 hover:w-215 duration-700 hover:h-155 rounded-2xl cursor-pointer' src={ptwo} alt="" />
                            </div>
                             <div className='md:mt-80 md:ml-5 md:grid md:grid-rows-2'>
                                <div className='text-2xl font-bold'>
                                MedTrack Healthcare App
                                </div>
                                <div className='mt-3 md:mt-9 font-medium text-gray-500 w-180'>
                                    ShopEasy is a modern, intuitive, and feature-rich e-commerce platform designed to provide a seamless online shopping experience for customers and a robust management system for vendors.
                                </div>
                            </div>
                        </div>
                        <div className='md:grid md:grid-rows-2 md:shrink-0'>
                            <div>
                            <img className='w-150 h-100 md:w-200 md:h-150 hover:w-215 duration-700 hover:h-155 rounded-2xl cursor-pointer' src={pthree} alt="" />
                            </div>
                            <div className='md:mt-80 md:ml-5 md:grid md:grid-rows-2'>
                                <div className='text-2xl font-bold'>
                                MedTrack Healthcare App
                                </div>
                                <div className='mt-3 md:mt-9 font-medium text-gray-500'>
                                    Doctor-patient communication with secure messaging and appointment tracking.
                                </div>
                            </div>
                        </div>
                        </div>
                        
                    </motion.div>

                </div>
           </div>

           </motion.div>

        </>
    )
}
export default Portfolio