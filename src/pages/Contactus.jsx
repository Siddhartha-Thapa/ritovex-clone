import Footer from '../components/Footer'
import Form from '../components/Form'
import {motion} from 'framer-motion'


const Contactus =()=>{
    return(
        <>
        <motion.div className='md:h-250'
          initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.5 }} // Trigger options
              transition={{ duration: 0.8 }}
        >
        <div className="mt-40 text-9xl ml-5 font-semibold" >
            Contact US
        </div>
        <div className="mt-10 text-3xl text-gray-600 ml-5 mr-5">
            Understand the various reasons behind these retractions, from personal conviction to external pressures, and discover the profound implications they can have on individuals, justice, and public perception
        </div>
        <Form />
        <Footer/>
        </motion.div>
        </>
    )
}
export default Contactus