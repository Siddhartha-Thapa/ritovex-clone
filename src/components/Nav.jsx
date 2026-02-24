import { useState, useEffect } from "react"
import { Link } from 'react-router-dom';
import { BiPhoneCall } from "react-icons/bi";
import { IoReorderThreeSharp } from "react-icons/io5";
const Nav=()=>{
    const [show, setShow] = useState(false);
        useEffect(() => {
        setTimeout(() => setShow(true), 100);
      }, []);
    const[selected, setselected]= useState("Company")
    const options=["About Us","Teams","Portfolio","Blogs","Contact Us"]
    return(
        <>
        <div className={`transition-all flex md:gap-0 md:flex md:h-20 fixed h-20 w-full top-0 left-0 md:w-full z-50 shadow-md bg-white duration-700 ease-out
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className=" md:w-40 border-none md:border md:border-dotted md:pt-0 pt-5 shrink-0">
                <Link to='/'>
                <img className="md:pl-5 md:p-7 w-35 pl-3 md:w-50" src="https://cdn.prod.website-files.com/6877e02f5387b6bdd6d338ec/6877fc04a8637ed3fa554e53_Ritovex%20Logo.svg" alt="" />
                </Link>
            </div>
            <div className="md:hidden ml-5 mt-5">
                <div className="md:hidden flex gap-4 text-md font-semibold justify-center">
                    <Link to='/about'><div className="w-19">About us</div></Link>
                    <Link to='/service'><div>Services</div></Link>
                    <Link to='/Project'><div>Projects</div></Link>
                </div>
            </div>
            <div className="md:border md:border-dotted">
                <div className=" invisible md:visible md:flex md:gap-5 md:pl-40 md:pr-40 md:w-210 md:pt-5 md:font-medium md:text-lg ">
                <Link to="/"><ul className="cursor-pointer">Home</ul></Link>
                <Link to="/about">
                <ul className="cursor-pointer hover:underline transition-all duration-300">About Us</ul>
                </Link>
                <ul>
                    <div className="relative inline-block group">
                        <div className="flex items-center gap-2 cursor-pointer select-none">
                            <span className="text-lg">{selected}</span>

        
                            <svg
                            className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

     
                        <div className="absolute left-0 mt-2 w-70 overflow-hidden 
                                            max-h-0 group-hover:max-h-60 
                                            transition-all duration-300 ease-in-out
                                            bg-white shadow-lg rounded-lg">

                                {options.map((option) => (
                                <div
                                    key={option}
                                    onClick={() => setSelected(option)}
                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                >
                                    {option}
                                </div>
                                ))}
                         </div>
                    </div>
                </ul>
                <Link to="/service">
                <ul className="cursor-pointer hover:underline">Services</ul>
                </Link>
                <Link to='/project'>
                <ul className="cursor-pointer hover:underline">Projects</ul>
                </Link>
                <ul className="cursor-pointer hover:underline">Pages</ul>
                </div>
            </div>
            <div className="md:border md:border-dotted md:flex md:gap-5 md:w-73">
                <button className="invisible md:visible md:cursor-pointer md:pl-3 md:font-medium md:text-xl">Cart(0)</button>
                <div className=" invisible md:visible md:mt-5 ,md:w-10 md:rounded-md  bg-gray-200 mb-5 pr-0 mr-0">
                  <BiPhoneCall className="m-3"/>
                </div>
                <div className="invisible md:visible md:text-sm md:font-medium md:mt-3 md:pl-0">Call Any Time
                    <div className="text-xl font-bold w-30">22(00)3423</div>
                </div>
            </div>
        </div>
        </>
    )
}
export default Nav