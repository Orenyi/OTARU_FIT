import React from 'react'
import OTARUFIT_logo from "../../images/OTARUFIT_logo.png";
import { useNavigate } from 'react-router-dom'

const Logo = () => {
    const navigate = useNavigate();
  return (
    <div className='bg-transparent'>
        <div className='flex flex-col bg-transparent gap-4'>
                <img src={OTARUFIT_logo} alt="logo" 
                    className='w-[150px] md:w-[220px] cursor-pointer bg-transparent' 
                    onClick={() => navigate("/")}
                />
                <p className='bg-transparent lg:max-w-sm text-gray-300 text-[14px]'>
                    A focused fitness community designed to help you train smarter and get stronger.
                </p>

                {/* ------------- Phone details ---------------- */}
                <div className='mt-2  bg-transparent '>
                    <h4 className='tracking-wide bg-transparent font-heading lg:max-w-sm text-white font-semiboldbold text-[16px] uppercase'>
                        Call Us Anytime:
                    </h4>
                    <a href='tel:+2348167527125' className='bg-transparent duration-300
                        lg:max-w-sm text-gray-300 text-[18px] lg:text-[22px] hover:text-[#E10600]'>
                       +2348167527125 
                    </a>
                </div>

                 {/* -------------Emails details ---------------- */}
                <div className='mt-2  bg-transparent '>
                    <h4 className='tracking-wide bg-transparent font-heading lg:max-w-sm text-white font-semiboldbold text-[16px] uppercase'>
                        Email Us:
                    </h4>
                    <a href='mailto:simonotaru14@gmail.com' className='bg-transparent duration-300
                        lg:max-w-sm text-gray-300 text-[18px] lg:text-[22px] hover:text-[#E10600]'>
                       info@otarufit 
                    </a>
                </div>
        </div>
    </div>
  )
}

export default Logo