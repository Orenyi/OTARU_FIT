import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaSnapchatGhost } from "react-icons/fa";

const Copyright = () => {
  return (
    <div className='bg-[#22272e]'>
        <div className='px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto 
             flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-0 bg-transparent mt-8'>
            <p className='bg-transparent text-[14px] md:text-[16px]'>
                © {new Date().getFullYear()} All Rights Reserved — 
                <span className='text-[#E10600] bg-transparent'> OTARUFIT</span>.
            </p>
            <div className='bg-transparent flex gap-5 text-[20px]'>
                <a href="https://www.instagram.com/simonotaru/" className='bg-transparent duration-300 hover:text-[#E10600]'>
                    <FaInstagram className='bg-transparent' />
                </a>
                <a href="https://www.tiktok.com/en/" className='bg-transparent duration-300 hover:text-[#E10600]'>
                    <FaTiktok className='bg-transparent' />
                </a>
                <a href="https://web.facebook.com/simon.otaru.566" className='bg-transparent duration-300 hover:text-[#E10600]'>
                    <FaFacebookF className='bg-transparent'/>
                </a>
                <a href="https://www.tiktok.com/en/" className='bg-transparent duration-300 hover:text-[#E10600]'>
                    <FaSnapchatGhost className='bg-transparent'/>
                </a>

            </div>

        </div>

    </div>
  )
}

export default Copyright