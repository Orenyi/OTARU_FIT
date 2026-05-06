import React from 'react'
import OTARUFIT_logo from "../../images/OTARUFIT_logo.png"
import { useNavigate } from 'react-router-dom'

const Logo = () => {
    const navigate = useNavigate();
  return (
    <div className='bg-transparent'>
        <img src={OTARUFIT_logo} alt="logo" 
            className='w-[150px] md:w-[220px] cursor-pointer bg-transparent' 
            onClick={() => navigate("/")}
        />
    </div>
  )
}

export default Logo