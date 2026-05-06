import React, { useEffect } from 'react'
import Logo from './Logo'
import NavLinks from './NavLinks'
import { motion, AnimatePresence } from "framer-motion";

import { CgMenuRight } from "react-icons/cg";
import { MdCloseFullscreen } from "react-icons/md";

const Menu = ({ open, setOpen, activeRed }) => {

    useEffect (() => {
        if (open) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }

         return () => {
            document.body.style.overflow = "auto";
        };
    },[open])


  return (
    <div className='relative bg-transparent'>

      {/* ---------------------TOP BAR------------------ */}
      <div className='relative z-50 bg-transparent flex justify-between items-center'>
        <div  onClick={() => setOpen(false)} className="cursor-pointer bg-transparent">
            <Logo />
        </div>


        <button
          className="px-4 py-1 md:px-6 md:py-3 flex items-center gap-2 font-semibold uppercase
                     text-[16px] md:text-[25px] bg-white text-black"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <>
              <span className='bg-transparent text-[12px] md:text-[16px]'>Close</span>
              <MdCloseFullscreen className='bg-transparent' />
            </>
          ) : (
            <>
              <span className='bg-transparent text-[12px] md:text-[16px]'>Menu</span>
              <CgMenuRight className='bg-transparent'/>
            </>
          )}
        </button>
      </div>
      

      {/* --------------------MENU OVERLAY------------------------ */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full h-screen bg-black 
                       z-40 flex items-center pl-6 md:pr-8 xl:pr-20 pt-24 md:justify-end 
                       text-[50px] md:text-[60px] xl:text-[70px] "
          >
            <div className="text-left md:text-right ">
              <NavLinks
                closeMenu={() => setOpen(false)}
                activeRed={activeRed}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default Menu
