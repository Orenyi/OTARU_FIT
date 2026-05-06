import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Menu from './Menu'


const Navbar = () => {

  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const activeRed = ({ isActive }) => (isActive ? "text-[#E10600]" : "text-white")

  return (
    <nav className=' bg-transparent absolute top-2 md:top-4 left-0 w-full z-50'> 
    <div className=' bg-transparent px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto'>
      <Menu
        open={open}
        setOpen={setOpen}
        activeRed={activeRed}
        

      />
    </div>
    
    </nav>
  )
}

export default Navbar