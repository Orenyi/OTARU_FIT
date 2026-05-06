import React from 'react'
import Logo from './Logo'
import QuickLinks from './QuickLinks'
import MapLocation from './MapLocation'
import Copyright from './Copyright'

const Footer = () => {
  return (
    <section className='bg-[#22272e] pt-16 pb-8 mt-8 overflow-x-hidden '>
      <div className='bg-transparent px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto'>

      <div className='grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] items-start bg-transparent gap-10 lg:gap-0 '>
        <Logo/>
        <QuickLinks/>
        <MapLocation/>
      </div>
        <div className='border-t mt-10 '></div>
      </div>

      

      <Copyright/>

    </section>
  )
}

export default Footer