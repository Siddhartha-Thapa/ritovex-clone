import Banner from '../assets/Servicebanner.jpg'
import Services from '../components/Services'
import {motion} from 'framer-motion'
import Cms from '../components/Cms'
import Faq from '../components/Faq'
import Testimonial from '../components/Testimonial'
import Banner1 from '../components/Banner'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
const Service =()=>{
    return(
        <>
        <motion.div className="mt-40 ml-6 h-full"
        initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.2 }} // Trigger options
              transition={{ duration: 0.8 }}
        >

        <div className="text-9xl font-semibold">
            Creative Solutions
        </div>
        <div className="mt-7 text-3xl text-gray-600 mr-10">
            We deliver innovative, tailor-made strategies that solve problems, spark ideas, and bring your vision to life—efficiently and effectively.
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
            <div className='mt-18 mb-7'>
                <img className='rounded-2xl ' src={Banner} alt="" />
            </div>
        </motion.div>
        <Services />
        <Cms/>
        <Faq />
        <Testimonial />
        <Banner1 />
        <Contact/>
        <Footer />
        </>
    )
}
export default Service