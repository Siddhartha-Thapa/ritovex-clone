import {motion} from 'framer-motion'
import mem1 from '../assets/mem1.jpg'
import mem2 from '../assets/mem2.jpg'
import mem3 from '../assets/mem3.jpg'
import mem4 from '../assets/mem4.jpg'
import mem5 from '../assets/mem5.jpg'

const Team =()=>{
    const members=[
        {
            imgurl:mem1,
            name:"Siddhartha Thapa",
            position:"CEO"
        },
          {
            imgurl:mem2,
            name:"Siddhartha Thapa",
            position:"CEO"
        },
          {
            imgurl:mem3,
            name:"Siddhartha Thapa",
            position:"CEO"
        },
          {
            imgurl:mem4,
            name:"Siddhartha Thapa",
            position:"CEO"
        },
          {
            imgurl:mem5,
            name:"Siddhartha Thapa",
            position:"CEO"
        },
        
    ]
    return(
        <>
        <motion.div className='h-screen'
        initial={{ opacity: 0, y: 100 }} // Hidden state
              whileInView={{ opacity: 1, y: 0 }} // Visible state
              viewport={{ once: true, amount: 0.1 }} // Trigger options
              transition={{ duration: 0.4 }}
        >
             <div className="text-sm flex justify-center">
            <div className="bg-gray-100 w-28 flex justify-center rounded-md">Team Members</div>
           </div>
           <div className='text-5xl font-semibold text-center mt-5'>
            Meet Our Expert Members
           </div>
           <div className='flex gap-5 rounded-lg overflow-scroll mt-10 h-120 ml-5'>
            {members.map((member)=>(
                <div className="w-100 h-120 shrink-0 pl-5">
                <div><img className='h-100 w-100 rounded-2xl' src={member.imgurl} alt="" /></div>
                <div className='text-xl font-semibold'>{member.name}</div>
                <div className='text-gray-600'>{member.position}</div>
            </div>
            ))}
           </div>
    
        </motion.div>
        </>
    )
}
export default Team