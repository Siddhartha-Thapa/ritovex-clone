import {motion} from 'framer-motion'
import Portfolio from '../components/Portfolio'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
const Project=()=>{
    return(
        <>
        <motion.div className="mt-60 ml-6 h-screen"
        initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.5 }} // Trigger options
              transition={{ duration: 0.8 }}
        >

        <div className="text-9xl font-semibold">
            Our Portfolios
        </div>
        <div className="mt-7 text-3xl text-gray-600 mr-10">
           From groundbreaking technological innovations to impactful community development initiatives, our work reflects our commitment to excellence, strategic vision, and delivering tangible results. See how we're shaping the future, one project at a time.
         </div>
         <div className='flex justify-start gap-9 mt-8'>
                <div>
                    <button class="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                    <div class="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                        
                        <span class="flex h-12 items-center justify-center">
                        Start Projects
                        </span>
                        
                        <span class="flex h-12 items-center justify-center">
                        Start Projects
                        </span>
                        
                    </div>
                    </button>
                </div>
                <div>
                     <button class="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-orange-500 px-8 font-medium text-black ">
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
            <div className='h-520'>

            <Portfolio/>
            </div>
            <Contact/>
            <div className='h-200'>
            <Footer/>
            </div>
            </motion.div>
        </>
    )
}
export default Project