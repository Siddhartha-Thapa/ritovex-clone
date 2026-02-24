import one from '../assets/blog1.jpg'
import two from '../assets/blog2.jpg'
import three from '../assets/blog3.jpg'
import {motion} from 'framer-motion'
import { GoDiscussionOutdated } from "react-icons/go";

const Blog=()=>{
    return(
        <>
        <motion.div className="py-20 px-4"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
        >
            <div className="w-20 bg-gray-200 rounded-md ml-4 flex justify-center text-sm">
                Our Blogs
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-4 mb-8 gap-6">
                <div className="ml-4 text-3xl md:text-5xl font-bold text-center md:text-left">
                    Read Our Recants Article
                </div>

                <div className="mr-0 md:mr-10">
                    <button className="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                        <div className="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                            <span className="flex h-12 items-center justify-center">
                                Browse All Article
                            </span>
                            <span className="flex h-12 items-center justify-center">
                                Browse All Article
                            </span>
                        </div>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">

                {[one,two,three].map((img,index)=>(
                <div key={index} className="w-full max-w-sm grid grid-rows-2">
                    <div>
                        <img src={img} alt="" className="w-full rounded-md" />
                    </div>

                    <div className="bg-gray-200 rounded-md p-5">
                        <div className='flex flex-col sm:flex-row gap-3 mt-2'>
                            <div>
                                <button className="group relative h-10 cursor-pointer overflow-hidden rounded-md bg-white px-6 font-medium text-black">
                                    <div className="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-10">
                                        <span className="flex h-10 items-center justify-center">
                                            Design
                                        </span>
                                        <span className="flex h-10 items-center justify-center">
                                            Design
                                        </span>
                                    </div>
                                </button>
                            </div>
                            <div className='flex gap-2 items-center'>
                                <GoDiscussionOutdated className='w-5 h-5' />
                                <span className='text-sm md:text-lg text-gray-600'>FEB 23, 2026</span>
                            </div>
                        </div>

                        <hr className='border border-dotted my-4' />

                        <div className='text-xl md:text-2xl font-semibold'>
                            <span className='hover:text-orange-400 duration-500 cursor-pointer'>
                                {index===0 && "Simple Tips for Better Website Design"}
                                {index===1 && "How to Speed Up Your Website Fast loading"}
                                {index===2 && "Best Tools for App Development Today world"}
                            </span>
                        </div>

                        <div className='text-sm text-gray-600 mt-3'>
                            Learn easy ways to improve your website’s look and feel.
                        </div>
                    </div>
                </div>
                ))}

            </div>
        </motion.div>
        </>
    )
}
export default Blog