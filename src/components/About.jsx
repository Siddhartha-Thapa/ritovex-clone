import { useState , useEffect} from "react"
import { motion } from 'framer-motion';
import banner from '../assets/Aboutus_banner.png'
import { HiOutlineBriefcase } from "react-icons/hi2";
import { IoFolderOutline } from "react-icons/io5";
import { TfiCup } from "react-icons/tfi";
import { FiUsers } from "react-icons/fi";
import { BiPhoneCall } from "react-icons/bi";
import {Link} from 'react-router-dom';

const About=()=>{
    const [show, setShow]= useState(false)

    useEffect(() => {
        setTimeout(() => setShow(true), 500);
    }, []);

    return(
        <>
        <motion.div
            className="py-16 px-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
        >
            <div className="text-sm flex justify-center">
                <div className="bg-gray-100 px-4 py-1 rounded-md">About Us</div>
            </div>

            <div className="flex justify-center mt-3 text-center">
                <div className="text-3xl md:text-5xl font-bold">
                    Who We Are. Learn About us
                </div>
            </div>

            <div className="flex justify-center mt-6">
                <div className="text-base md:text-xl max-w-3xl text-center text-gray-500">
                    We are a dynamic team of innovators, storytellers, and visionaries dedicated to transforming ideas into extraordinary experiences.
                </div>
            </div>
        </motion.div>

        <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 px-4 gap-8"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="animate-reveal-up flex justify-center">
                <img src={banner} alt="" className="w-full max-w-md md:max-w-full" />
            </div>

            <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4 }}
            >

            {/* Card 1 */}
            <div className="bg-gray-100 rounded-xl p-6 grid grid-cols-2 items-center">
                <div className="flex justify-center">
                    <IoFolderOutline className="w-14 h-14 md:w-20 md:h-20"/>
                </div>
                <div>
                    <div className="font-bold text-2xl md:text-4xl">200+</div>
                    <div className="text-gray-500 text-sm md:text-base">
                        We deliver great work always
                    </div>
                </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-100 rounded-xl p-6 grid grid-cols-2 items-center">
                <div className="flex justify-center">
                    <HiOutlineBriefcase className="w-14 h-14 md:w-20 md:h-20"/>
                </div>
                <div>
                    <div className="font-bold text-2xl md:text-4xl">10+</div>
                    <div className="text-gray-500 text-sm md:text-base">
                        Experience you can count on
                    </div>
                </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-100 rounded-xl p-6 grid grid-cols-2 items-center">
                <div className="flex justify-center">
                    <TfiCup className="w-14 h-14 md:w-20 md:h-20"/>
                </div>
                <div>
                    <div className="font-bold text-2xl md:text-4xl">20+</div>
                    <div className="text-gray-500 text-sm md:text-base">
                        Award-Winning Work, Trusted Results
                    </div>
                </div>
            </div>

            {/* Card 4 */}
            <div className="bg-gray-100 rounded-xl p-6 grid grid-cols-2 items-center">
                <div className="flex justify-center">
                    <FiUsers className="w-14 h-14 md:w-20 md:h-20"/>
                </div>
                <div>
                    <div className="font-bold text-2xl md:text-4xl">5K+</div>
                    <div className="text-gray-500 text-sm md:text-base">
                        We have happy Clients worldwide
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:col-span-2 mt-4">
                <Link to='/about' >
                <button className="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                    <div className="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                        <span className="flex h-12 items-center justify-center">
                            More About Us
                        </span>
                        <span className="flex h-12 items-center justify-center">
                            More About Us
                        </span>
                    </div>
                </button>
                </Link>

                <div className="flex items-center gap-4">
                    <div className="bg-gray-100 w-12 h-12 flex justify-center items-center rounded-lg">
                        <BiPhoneCall className="w-6 h-6"/>
                    </div>

                    <div>
                        <div className="text-sm font-bold">
                            Get free Qoute
                        </div>
                        <div className="text-lg md:text-xl font-bold">
                            22(00)356 7890
                        </div>
                    </div>
                </div>

            </div>

            </motion.div>
        </motion.div>
        </>
    )
}

export default About