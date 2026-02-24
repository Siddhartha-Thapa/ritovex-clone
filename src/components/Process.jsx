import { HiOutlineDocumentSearch } from "react-icons/hi";
import { FaPencilRuler } from "react-icons/fa";
import { IoRocketOutline } from "react-icons/io5";


const Process=()=>{
    return(
        <>
        <div className='h-full w-full mt-370 bg-gray-700 relative '>
            <div className=" absolute mt-20 ml-6">
                Working Process
            </div>
            <div className="absolute mt-35 ml-6 md:grid md:grid-cols-2">
                <div className="text-3xl md:text-5xl font-bold md:w-150 w-full mb-7 md:mb-0">
                        Explore Our 3 Step Working Process
                </div>
                <div className=" md:h-screen md:grid md:grid-rows-3 gap-3 mt-30 md:mt-0">
                    <div className="bg-gray-100 rounded-2xl grid grid-rows-2 h-35 md:h-auto mb-4 md:mb-0">
                        <div className="flex justify-between">
                            <div className="mt-2 ml-5"><HiOutlineDocumentSearch className="w-15 h-15" /></div>
                            <div className="text-6xl font-bold text-gray-300 mt-2 mr-5">01</div>
                        </div>
                        <div className="grid grid-rows-2 ml-5">
                            <div className="md:text-4xl text-2xl font-semibold">
                                Discovery & Strategy
                            </div>
                            <div>
                                We start by understanding your vision, goals,
                            </div>

                        </div>

                    </div>
                     <div className="bg-gray-100 rounded-2xl grid grid-rows-2 h-35 md:h-auto mb-4 md:mb-0">
                        <div className="flex justify-between">
                            <div className="mt-2 ml-5"><FaPencilRuler className="w-15 h-15" /></div>
                            <div className="text-6xl font-bold text-gray-300 mt-2 mr-5">02</div>
                        </div>
                        <div className="grid grid-rows-2 ml-5">
                            <div className="md:text-4xl text-2xl font-semibold">
                                Design & Development
                            </div>
                            <div>
                                We start by understanding your vision, goals,
                            </div>

                        </div>

                    </div>
                     <div className="bg-gray-100 rounded-2xl grid grid-rows-2 h-35 md:h-auto">
                        <div className="flex justify-between">
                            <div className="mt-2 ml-5"><IoRocketOutline className="w-15 h-15" /></div>
                            <div className="text-6xl font-bold text-gray-300 mt-2 mr-5">03</div>
                        </div>
                        <div className="grid grid-rows-2 ml-5">
                            <div className="md:text-4xl text-2xl font-semibold">
                                Discovery & Strategy
                            </div>
                            <div>
                                We start by understanding your vision, goals,
                            </div>

                        </div>

                    </div>

                </div>

            </div>
            <div className="absolute md:mt-70 ml-6 mt-60">
                <button class="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                    <div class="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                        
                        <span class="flex h-12 items-center justify-center">
                        Start Project
                        </span>
                        
                        <span class="flex h-12 items-center justify-center">
                        Start Project
                        </span>
                        
                    </div>
                    </button>
            </div>
           </div>
        </>
    )
}
export default Process