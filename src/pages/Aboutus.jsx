import {motion} from 'framer-motion'
import Banner1 from '../assets/Aboutusbanner.jpg'
import { HiOutlineBriefcase } from "react-icons/hi2";
import { IoFolderOutline } from "react-icons/io5";
import { TfiCup } from "react-icons/tfi";
import { FiUsers } from "react-icons/fi";
import Whyus from '../components/Whyus';
import Team from '../components/Team';
import Banner from '../components/Banner'
import Services from '../components/Services'
import Contact from '../components/Contact';
import Footer from '../components/Footer';
const Aboutus = ()=>{
    return(
        <>
        <motion.div className='h-screen'
        initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.5 }} // Trigger options
              transition={{ duration: 0.8 }}
        >
            <div className="mt-40 flex justify-center text-8xl font-bold">About Us</div>
            <div className='text-2xl text-gray-700 text-center pl-7 pr-7 mt-4 font-bold'>
                We're a creative agency fueled by passion and purpose. We partner with brands to craft unforgettable experiences and meaningful connections. From concept to execution, we blend strategic thinking with innovative design to deliver results that don't just look good – they perform. Let's create something extraordinary together.
            </div>
            <div className='flex justify-center gap-9 mt-8'>
                <div>
                    <button class="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                    <div class="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                        
                        <span class="flex h-12 items-center justify-center">
                        Our Services
                        </span>
                        
                        <span class="flex h-12 items-center justify-center">
                        Our Services
                        </span>
                        
                    </div>
                    </button>
                </div>
                <div>
                     <button class="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-white px-8 font-medium text-black border-2">
                    <div class="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                        
                        <span class="flex h-12 items-center justify-center">
                        Get Free Consultation
                        </span>
                        
                        <span class="flex h-12 items-center justify-center ">
                         Get Free Consultation

                        </span>
                        
                    </div>
                    </button>
                </div>
            </div>
            <div className='mt-18'>
                <img className='rounded-2xl mx-8' src={Banner1} alt="" />
            </div>
            <div className='flex justify-around'>
                <div className="bg-gray-100 rounded-xl m-6 grid grid-cols-2">
                            <div className="flex justify-center pt-5">
                              <IoFolderOutline className="w-20 h-20"/>
                            </div>
                            <div className="grid ">
                                <div className="flex  items-center font-bold text-4xl">
                                  200+
                                </div>
                              
                                <div className="flex justify-center text-left font-medium text-gray-500 mt-0 pt-0">
                                
                                  We deliver great work always
                                </div>
                            </div>
                </div>
                <div className="bg-gray-100 rounded-xl m-6  grid grid-cols-2">
                             <div className="flex justify-center mt-3">
                                <HiOutlineBriefcase className="w-20 h-20"/>
                             </div>
                             <div className="grid grid-rows-2">
                                  <div className="flex items-center text-4xl font-bold">
                                    10+
                                  </div>
                                  <div className="flex justify-center text-left mr-2 font-medium text-gray-500">
                                    Experience you can count on
                                  </div>
                             </div>
                </div>
                 <div className="bg-gray-100 rounded-xl m-6 grid grid-cols-2">
                            <div className="flex justify-center mt-3">
                              <TfiCup className="w-20 h-20"/>
                            </div>
                            <div className="grid grid-rows-2">
                                <div className="flex items-center font-bold text-4xl">
                                  20+
                                </div>
                                <div className="text-gray-500 flex justify-center text-left mr-2 font-medium">
                                  Award-Winning Work, Trusted Results
                                </div>
                            </div>
                </div>
                <div className="bg-gray-100 rounded-xl m-6  grid grid-cols-2">
                            <div className="flex justify-center mt-3">
                              <FiUsers className="w-20 h-20"/>
                            </div>
                            <div className="grid grid-rows-2">
                
                              <div className="flex items-center font-bold text-4xl">
                                  5K+
                                </div>
                                <div className="text-gray-500 flex justify-center text-left mr-2 font-medium">
                                  We have happy Clients worldwide
                                </div>
                            </div>
                </div>
            </div>
            <Whyus/>
            <div className='mt-20'>
            <Banner/>
        </div>
        <div>
            <Services />
        </div>
        <div className='mt-30'>
          <Team/>
        </div>
        <div>
          <Contact/>
        </div>
        <div>
          <Footer/>
        </div>
        </motion.div>
        </>
    )
}
export default Aboutus