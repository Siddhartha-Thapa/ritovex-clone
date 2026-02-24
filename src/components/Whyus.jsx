import image from '../assets/aboutpage.png'

const Whyus =()=>{
    return(
        <>
        <div className='mt-10 grid grid-cols-2'>
            <div>
                <img src={image} alt="" />
            </div>
            <div>
                <div className="text-sm flex justify-start">
            <div className="bg-gray-100 w-20 flex justify-center rounded-md">About Us</div>
           </div>
           <div className='text-5xl font-semibold mt-4 ml-2'>
            Your Success, Our Priority.
           </div>
           <div className='text-md text-gray-600 mt-7'>
            We're dedicated to helping you achieve your goals with a simple, user-friendly experience. We believe our commitment to your success sets us apart.
           </div>
           <hr className='mt-15 ml-0 mr-4' />
           <div className='flex gap-40 mt-5'>
            <div>
                <div className='text-2xl font-semibold'>Innovate to Lead</div>
                <div>Foster creativity and embrace innovation to stay ahead of the competition.
                </div>
            </div>
            <div>
                <div className='text-2xl font-semibold'>Optimize for Growth</div>
                <div>Streamline processes and resources to maximize efficiency and profitability.</div>
            </div>
           </div>
            <hr className='mt-15 ml-0 mr-4' />
           <div className='flex gap-40 mt-5'>
            <div>
                <div className='text-2xl font-semibold'>Engage with Purpose</div>
                <div>Build meaningful relationships with customers through
                </div>
            </div>
            <div>
                <div className='text-2xl font-semibold'>Scale with Strategy</div>
                <div>Expand your business by implementing structured, scalable plans</div>
            </div>
           </div>
           <div className='mt-6'>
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
            </div>
        </div>
        </>
    )
}
export default Whyus