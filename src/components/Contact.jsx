import {Link} from 'react-router-dom'

const Contact=()=>{
    return(
    <>
    <div className="bg-black mx-4 md:mx-8 rounded-xl w-full py-16 md:py-24">
        <div className="flex justify-center text-center px-4 pb-4 text-white text-base md:text-lg">
            Have a project in mind? Just let us know!
        </div>

        <div className="flex justify-center text-center px-4 text-4xl md:text-6xl lg:text-8xl font-extrabold text-white">
            Let's Start Talk
        </div>

        <div className="flex justify-center pt-12 md:pt-20">
            <Link to='/contact'>
            <button className="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-white px-8 font-medium text-black">
                <div className="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                    <span className="flex h-12 items-center justify-center">
                        Connect With Us
                    </span>
                    <span className="flex h-12 items-center justify-center">
                        Connect With Us
                    </span>
                </div>
            </button>
            </Link>
        </div>
    </div>
    </>    
    )
}
export default Contact