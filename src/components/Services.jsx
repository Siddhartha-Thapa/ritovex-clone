import { useState, useEffect } from "react";
import { motion } from 'framer-motion';
import { MdArrowOutward } from "react-icons/md";
import one from '../assets/one.jpg'
import two from '../assets/two.jpg'
import three from '../assets/three.jpg'
import four from '../assets/four.jpg'
const Services =()=>{
   const services=[
    {
        id:'01',
        name:"Web Designing",
        description:'Focuses on the aesthetic and user experience of a website, creating visually appealing and intuitive layouts. It involves aspects like graphic design, typography, and color schemes to enhance user engagement.',
        imageurl:one,
    },
    {
        id:'02',
        name:"Web Development",
        description:"Involves the coding and programming that makes a website functional and interactive. This includes front-end development (what users see) and back-end development (server, database, and application logic).",
        imageurl:two,
    },
    {
        id:"03",
        name:"Branding",
        description:"The process of creating a unique identity for a company or product, encompassing its name, logo, messaging, and overall market perception. It aims to establish recognition and a positive emotional connection with the target audience.",
        imageurl:three
    },
    {
        id:"04",
        name:"Product Design",
        description:"Encompasses the entire process of creating a new product, from conceptualization and research to prototyping and final execution. It focuses on solving user problems and enhancing the overall user experience and functionality of a product.",
        imageurl:four
    }
   ]

    return(
        <>
            <motion.div className="bg-black h-80 mt-10"
             initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.5 }} // Trigger options
              transition={{ duration: 0.8 }}>
                <div className="flex justify-center pt-25">
                <div className="text-sm rounded-md h-7 flex justify-center items-center text-white bg-zinc-700 font-semibold w-20">
                Services
                </div>
                </div>
                <div className="grid grid-rows-2 text-white mt-4">
                    <div className="flex justify-center text-5xl font-semibold">
                        Your Needs, Our Expertise
                    </div>
                    <div className="flex justify-center mt-3">

                    <div className="md:flex md:justify-center text-center md:w-150 text-lg">
                        Your Vision, Our Expertise – Together, we bring ideas to life  with tailored solutions that deliver real results. Let’s build something amazing.
                    </div>
                    </div>
                </div>
            </motion.div>
            <div className=" bg-black h-full">
                {services.map((service)=>{
                    return(
                <div className="md:inline-block md:h-20 md:mb-20 md:relative md:group md:hover:mb-42 duration-500 mb-5">
                    <div className="flex relative group h-20 hover:cursor-pointer">
                    <div className="text-gray-500 text-2xl font-bold ml-2 group-hover:text-orange-400">
                        {service.id}
                    </div>
                    <div className="text-white font-extrabold text-5xl pl-2 w-280 group-hover:text-orange-400">
                        {service.name}
                    </div>
                    <div className="absolute right-0 mr-40 opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-3 z-10">
                        <img  className="w-80 h-80 rounded-2xl" src={service.imageurl} alt="" />
                    </div>
                    <div className="border-2 border-gray-500 rounded-3xl h-13 w-18 flex justify-center items-center mr-4 group-hover:bg-orange-400 group-hover:border-none">
                    <MdArrowOutward className="text-white w-10 h-10" />
                    </div>
                    
                    </div>
                    <hr  className="invisible md:visible text-gray-500 group-hover:translate-y-38 duration-400 ease-in"/>
                    <div className="md:absolute left-0 md:mt-2 md:w-180 md:overflow-hidden 
                                            md:max-h-0 group-hover:max-h-40
                                            duration-380 ease-linear
                                            bg-black shadow-lg text-white">
                        <div className="px-8 py-2  text-xl font-sans">
                            {service.description}
                        </div>
                        <hr className="visible md:invisible" />

                    </div>
                    
                </div>
                )})}
                
            </div>
        </>
    )
}
export default Services