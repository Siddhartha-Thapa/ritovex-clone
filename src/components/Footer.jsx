import { PiPaperPlaneRightThin } from "react-icons/pi";
import { BiPhoneCall } from "react-icons/bi";
import { CiMail } from "react-icons/ci";
import { LuMapPin } from "react-icons/lu";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { AiOutlinePinterest } from "react-icons/ai";
import { PiTiktokLogoLight } from "react-icons/pi";
import { FaLinkedin } from "react-icons/fa";
const Footer=()=>{
    return(
        <>
        <div className="h-full bg-black mt-20 md:mt-30 relative px-4 md:px-10">
            
            <div className="flex flex-col md:flex-row text-white pt-10 md:pt-15 gap-8 md:gap-0">
                <div className="text-left text-2xl md:text-3xl font-semibold w-full md:w-1/2">
                    Get the latest tips for social media growth and marketing straight to your inbox!
                </div>

                <div className="flex flex-col sm:flex-row gap-6 md:gap-20 w-full md:w-1/2 items-start md:items-center">
                    <div className="w-full">
                        <input className="focus:outline-none text-lg md:text-2xl placeholder-white bg-black border-b border-white w-full py-2" placeholder="john@example.com" type="text" />
                    </div>
                    <div>
                        <button className="bg-black text-white hover:cursor-pointer hover:-translate-x-3 duration-500 flex items-center gap-2">
                            Subscribe now 
                            <span>
                            <PiPaperPlaneRightThin className="w-6 h-6 md:w-7 md:h-7" />
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between text-white text-xl md:text-2xl font-semibold mt-12 md:mt-15 gap-6 md:gap-0">
                <div>Site Map</div>
                <div>Support</div>
                <div>Utilities</div>
                <div>Contact Us</div>
            </div>

            <div className="flex flex-col md:flex-row text-white text-base md:text-lg font-medium gap-10 md:gap-0">
                
                <div className="mt-7 md:ml-10">
                    <div className="hover:text-orange-500 cursor-pointer">Home</div>
                    <div className="hover:text-orange-500 cursor-pointer">Services</div>
                    <div className="hover:text-orange-500 cursor-pointer">Pricing</div>
                    <div className="hover:text-orange-500 cursor-pointer">Blogs</div>
                    <div className="hover:text-orange-500 cursor-pointer">Projects</div>
                </div>

                <div className="mt-7 md:ml-32">
                    <div className="hover:text-orange-500 cursor-pointer">Contact Us</div>
                    <div className="hover:text-orange-500 cursor-pointer">About Us</div>
                    <div className="hover:text-orange-500 cursor-pointer">Team Member</div>
                    <div className="hover:text-orange-500 cursor-pointer">Login Now</div>
                    <div className="hover:text-orange-500 cursor-pointer">Register Now</div>
                </div>

                <div className="mt-7 md:ml-32">
                    <div className="hover:text-orange-500 cursor-pointer">Licensing</div>
                    <div className="hover:text-orange-500 cursor-pointer">Style Guide</div>
                    <div className="hover:text-orange-500 cursor-pointer">Changelog</div>
                    <div className="hover:text-orange-500 cursor-pointer">Instructions</div>
                    <div className="hover:text-orange-500 cursor-pointer">404 Not Found</div>
                </div>

                <div className="mt-7 md:ml-32">
                    <div className="flex gap-4">
                        <BiPhoneCall className="w-6 h-6 md:w-7 md:h-7" /><span>9765433494</span>
                    </div>
                    <div className="flex gap-4 mt-5">
                        <CiMail className="w-6 h-6 md:w-7 md:h-7" /><span>hello@domain.com</span>
                    </div>
                    <div className="flex gap-4 mt-5">
                        <LuMapPin className="w-7 h-7 md:w-9 md:h-9" /><span>Springfield 1234 Elmwood Street, IL 62701 USA</span>
                    </div>
                </div>

            </div>

            <hr className="text-white mt-9"/>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0">
                
                <div className="text-white text-base md:text-lg font-semibold mt-6 md:mt-8">
                    Designed by <span className="text-orange-500 underline">Ritovex</span> Powered by <span className="text-orange-500 underline">Webflow</span>
                </div>

                <div className="flex flex-wrap items-center gap-4 md:gap-6 mt-4 md:mt-8 text-white">
                    <div className="text-white text-base md:text-lg font-semibold">Follow Us</div>
                    <div className="w-6 h-6 md:w-7 md:h-7"><CiFacebook/></div>
                    <div className="w-6 h-6 md:w-7 md:h-7"><FaInstagram/></div>
                    <div className="w-6 h-6 md:w-7 md:h-7"><FaLinkedin/></div>
                    <div className="w-6 h-6 md:w-7 md:h-7"><AiOutlinePinterest/></div>
                    <div className="w-6 h-6 md:w-7 md:h-7"><PiTiktokLogoLight/></div>
                </div>

            </div>

            <div className="mt-10">
                <img className="w-full md:w-auto" src="https://cdn.prod.website-files.com/6877e02f5387b6bdd6d338ec/687d5613e2010bf94bbd8e0a_Footer%20Title%20Logo.svg" alt="" />
            </div>

            <div className="bottom-4 right-4 fixed">
                <div className="bg-white text-sm rounded-md w-40 h-8 flex justify-center items-center shadow-2xl border border-gray-600">
                Made in Webflow
                </div>
            </div>

        </div>
        </>
    )
}
export default Footer