import Benifit from '../assets/Benifit.jpg'
import { MdOutlineVerified } from "react-icons/md";

const Cms=()=>{
    return(
        <>
        <div className="py-20 px-4">

        <div className="text-sm flex justify-center">
            <div className="bg-gray-100 px-4 py-1 rounded-md">CMS Technology</div>
        </div>

        <div className="mt-7 flex justify-center text-center text-3xl md:text-5xl font-semibold">
            Tools We Use to Build Great Products
        </div>

        <div className="text-center text-base md:text-lg text-gray-600 mt-4">
            We use modern, reliable technologies to craft fast, user-friendly digital experiences.
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-12">
            {["Webflow","Frontflow","LoremStack","PixelFlow","Masskov","MassiWave","DevSpace"].map((item,index)=>(
                <div key={index} className="bg-gray-300 w-32 h-32 md:w-50 md:h-50 rounded-full flex justify-center items-center hover:text-white hover:bg-black duration-500 text-center">
                    <div className="text-lg md:text-2xl font-semibold">{item}</div>
                </div>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 mt-20">
            <div>
                <img src={Benifit} alt="" className="w-full"/>
            </div>

            <div className='bg-zinc-800 p-8'>
                <div className='w-24 h-8 bg-gray-700 flex justify-center items-center text-md text-white rounded-lg font-semibold'>
                    Benifit
                </div>

                <div className='text-white text-3xl md:text-6xl font-bold mt-4'>
                    Why Choose Our Services
                </div>

                <div className='text-white mt-5'>
                    Get high-quality results, faster delivery, and tailored solutions that grow with your business.
                </div>

                <hr className='mt-10 border-gray-600' />

                <div className='mt-8 flex gap-6 items-center'>
                    <MdOutlineVerified className='text-orange-500 w-7 h-7' />
                    <div className='text-white text-xl md:text-3xl font-semibold'>Fast & Reliable Delivery</div>
                </div>

                <div className='mt-3 text-white'>
                    We prioritize timely completion without compromising quality.
                </div>
            </div>
        </div>

        </div>
        </>
    )
}
export default Cms