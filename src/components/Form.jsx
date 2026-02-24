import image from '../assets/contactimage.jpg'
import {motion} from 'framer-motion'

const Form =()=>{
    return(
        <>
        <motion.div className="bg-gray-200 py-20 px-4 grid grid-cols-1 md:grid-cols-2 gap-12 h-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >

            <div>
                <img className='rounded-2xl w-full' src={image} alt="" />
            </div>

            <div>
                <div className="bg-gray-100 inline-block px-4 py-1 rounded-md font-semibold text-sm">
                    Get in touch
                </div>

                <div className='text-3xl md:text-5xl font-semibold mt-4'> 
                    Send Your Message
                </div>

                <hr className='mt-8' />

                <form>

                    <div className='flex flex-col md:flex-row gap-6 mt-8'>
                        <div className="w-full">
                            <div className='mb-2'>Name*</div>
                            <input className='bg-gray-100 w-full h-12 rounded-2xl pl-5' placeholder='Siddhartha Thapa' type="text" required />
                        </div>

                        <div className="w-full">
                            <div className='mb-2'>Email*</div>
                            <input className='bg-gray-100 w-full h-12 rounded-2xl pl-5' placeholder='siddharthathapa001@gmail.com' type="email" required />
                        </div>
                    </div>

                    <div className='flex flex-col md:flex-row gap-6 mt-6'>
                        <div className="w-full">
                            <div className='mb-2'>Phone Number*</div>
                            <input className='bg-gray-100 w-full h-12 rounded-2xl pl-5' placeholder='+977 9765433494' type="text" required />
                        </div>

                        <div className="w-full">
                            <div className='mb-2'>Budget*</div>
                            <input className='bg-gray-100 w-full h-12 rounded-2xl pl-5' placeholder='Type your budget' type="text" required />
                        </div>
                    </div>

                    <div className='mt-6'>
                        <div className='mb-2'>Inquiry about</div>
                        <textarea className='bg-gray-100 w-full h-40 pl-5 pt-3 rounded-2xl resize-none' placeholder='Write your message'></textarea>
                    </div>

                    <button className='bg-black text-white text-md w-40 h-12 rounded-2xl mt-6' type='submit'>
                        Send Message
                    </button>

                </form>
            </div>

        </motion.div>
        </>
    )
}
export default Form