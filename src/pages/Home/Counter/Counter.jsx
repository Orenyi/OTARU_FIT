import React from 'react'
import AnimatedCounter from './AnimatedCounter'

const Counter = () => {
  return (
    <section className='mt-20 lg:mt-24 xl:mt-32 py-8 bg-[#E10600] text-gray-200 '>
        <div className='px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto grid grid-cols-2 lg:grid-cols-4 
          text-center bg-transparent gap-6'>
          
          {/* ---------- 1st Col ---------------- */}
          <div className='bg-transparent flex flex-col '>
            <AnimatedCounter value={40}/>
            <p className='text-[20px] lg:text-[30px] font-bold font-heading tracking-wider leading-tight
              bg-transparent -mt-4 lg:-mt-6'>
              Minutes <br />per class
            </p>
          </div>

           {/* ---------- 2nd Col ---------------- */}
          <div className='bg-transparent flex flex-col '>
            <AnimatedCounter value={18}/>
            <p className='text-[20px] lg:text-[30px] font-bold font-heading tracking-wider leading-tight 
              bg-transparent -mt-4 lg:-mt-6'>
              Classes <br />per week
            </p>
          </div>

           {/* ---------- 3rd Col ---------------- */}
          <div className='bg-transparent flex flex-col '>
            <AnimatedCounter value={6}/>
            <p className='text-[20px] lg:text-[30px] font-bold font-heading tracking-wider leading-tight 
              bg-transparent -mt-4 lg:-mt-6'>
              Trainers
            </p>
          </div>    
          
           {/* ---------- 3rd Col ---------------- */}
          <div className='bg-transparent flex flex-col '>
            <AnimatedCounter value={5} suffix='+'/>
            <p className='text-[20px] lg:text-[30px] font-bold font-heading tracking-wider leading-tight
               bg-transparent -mt-4 lg:-mt-6'>
              Years of <br /> experience
            </p>
          </div>                  

        </div>
    </section>
  )
}

export default Counter