import { useState } from "react"

const Faq=()=>{
    const[activeIndex, setActiveIndex]=useState(null)

    const handleToggle=(index)=>{
        setActiveIndex((prevIndex)=>(prevIndex===index?null:index))
    }

    const questionAns =[ 
    {
        question:"What Services do you offer?",
        answer:"The provided image already contains placeholder text for this section. I've retained it as requested, but typically, this would be more specific."
    },
    {
        question:"What is Project Timeline?",
        answer:"The provided image already contains placeholder text for this section. I've retained it as requested, but typically, this would be more specific."
    },
    {
        question:"Do You Offer Ongoing Support?",
        answer:"Yes, absolutely. We believe in building long-term relationships with our clients. Our ongoing support packages ensure your digital assets remain secure, up-to-date, and perform optimally."
    },
    {
        question:"Do You Ensure Equality?",
        answer:"Thorough requirement gathering, agile development methodologies, continuous testing and quality assurance at every stage, regular client feedback loops, and adherence to industry best practices and coding standards. Our experienced team is dedicated to delivering robust, user-friendly, and high-performing solutions."
    },
    {
        question:"Can I Request Custom Features?",
        answer:"Yes, we welcome custom feature requests! We understand that every business has unique requirements. Our flexible development approach allows us to incorporate custom functionalities and integrations to perfectly align with your vision and business goals."
    }
    ];

    return(
        <>
        <div className="py-24 px-4">
            <div className="text-sm flex justify-center">
                <div className="bg-gray-100 px-4 py-1 flex justify-center rounded-md">FAQs</div>
            </div>

            <div className="text-center text-3xl md:text-5xl font-bold mt-4">
                Frequently Asked Questions
            </div>

            <div className="flex justify-center mt-4">
                <div className="text-gray-600 text-center max-w-3xl">
                    We use modern, reliable technologies to craft fast, user-friendly digital experiences. Our stack is built for performance, scalability, and smooth development.
                </div>
            </div>

            <div className="flex flex-col lg:flex-row mt-12 gap-10">
                
                <div className="bg-gray-200 w-full lg:w-1/2 p-8 rounded-md">
                    <div className="font-bold text-2xl md:text-4xl">
                        Still have more questions?
                    </div>
                    <hr className="border-gray-600 mt-6" />
                    <div className="mt-5">
                        If you’re curious or need more info, feel free to reach out—we’re here to help!
                    </div>
                    <div className="mt-12">
                        <button className="group relative h-12 cursor-pointer overflow-hidden rounded-md bg-black px-8 font-medium text-white">
                            <div className="relative flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.6,0.01,0,1)] group-hover:-translate-y-12">
                                <span className="flex h-12 items-center justify-center">
                                    Contact Us Now
                                </span>
                                <span className="flex h-12 items-center justify-center">
                                    Contact Us Now
                                </span>
                            </div>
                        </button>
                    </div>
                </div>

                <div className="w-full lg:w-1/2">
                    {questionAns.map((items,index)=>(
                        <div key={index}>
                            <div 
                                onClick={()=>handleToggle(index)} 
                                className="flex rounded-xl cursor-pointer justify-between items-center bg-gray-200 mt-3"
                            >
                                <div className="text-lg md:text-2xl p-5 font-bold">
                                    {items.question}
                                </div>
                                <div className="text-2xl pr-5 font-thin">
                                    {activeIndex === index? "x":"+"}
                                </div>
                            </div>

                            <div className={`bg-gray-200 rounded-md mt-1 mb-4 overflow-hidden text-sm md:text-md ${activeIndex === index ? "max-h-96":"max-h-0"} duration-300 px-5`}>
                                {items.answer}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
        </>
    )
}
export default Faq