import { useState, useEffect } from 'react';
import { FaRegPlayCircle } from "react-icons/fa";
import banner from '../assets/banner.png'

const Hero=()=>{
    const [show, setShow] = useState(false);
    useEffect(() => {
        setTimeout(() => setShow(true), 200);
    }, []);

    return(
        <>
        <div className={`transition-all duration-700 ease-out flex flex-col md:flex-row items-center justify-between min-h-screen px-6 md:px-16 pt-32 md:pt-0
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>

            <div className="max-w-xl md:mt-30">
                <div className='bg-gray-100 font-medium text-sm p-1 w-fit'>
                    Creative Ideas That Inspire Growth
                </div>

                <div className='mt-4 text-3xl sm:text-4xl md:text-6xl font-bold'>
                    World's Best Creative Agency Team
                </div>

                <div className='mt-6 text-gray-600 text-sm md:text-md'>
                    World’s best creative agency team – crafting legendary brands through bold ideas, strategic genius, and flawless execution that dominates the global stage.
                </div>

                <div className='flex flex-col sm:flex-row gap-6 mt-8'>
                    <button className="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                        <div className="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                            <span className="flex h-12 items-center justify-center">Get Started</span>
                            <span className="flex h-12 items-center justify-center">Get Started</span>
                        </div>
                    </button>

                    <div className='cursor-pointer flex gap-3 items-center'>
                        <FaRegPlayCircle className='w-8 h-8 md:w-10 md:h-10' />
                        <div className='text-lg md:text-xl font-sans'>Watch demo</div>
                    </div>
                </div>
            </div>

            <div className='mt-16 md:mt-40 w-full md:w-1/2'>
                <img className="w-full h-auto" src={banner} alt="" />
            </div>
        </div>

        <div className='relative my-20 px-6'>
            <hr />
            <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 bg-gray-100 h-10 flex items-center rounded-2xl text-sm md:text-base">
                Trusted Partners Worldwide for Success
            </div>
        </div>
        </>
    )
}
export default Hero