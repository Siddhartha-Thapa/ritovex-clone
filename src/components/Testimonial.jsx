import {motion} from 'framer-motion'
const Testimonial =()=>{
    return(
        <>
        <motion.div className="h-70"
        initial={{ opacity: 0, y: 50 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.5 }} // Trigger options
              transition={{ duration: 0.8 }}
        >
            <div className="text-sm flex justify-center">
            <div className="bg-gray-100 w-20 flex justify-center rounded-md">Testimonial</div>
           </div>
           <div className="flex justify-center">
                <div className="text-5xl font-semibold mt-3">
                What Our Clients are Saying
                </div>
           </div>
           <div className="flex justify-center">
            <div className="text-md text-gray-500 text-center w-150 mt-5">
                Hear directly from our clients about their experiences and the results we've delivered. Explore Client Feedback
            </div>
           </div>
        </motion.div>
        </>
    )
}
export default Testimonial