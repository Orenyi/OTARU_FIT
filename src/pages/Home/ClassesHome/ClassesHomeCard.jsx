import React from 'react'

const ClassesHomeCard = ({ image, title}) => {
  return (
    <div className='relative group overflow-hidden rounded-xl cursor-pointer'>

        {/* ------------image ------------ */}

        <img src={image} alt={title}
            className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
        />

        {/* -------------- Dark Overlay ------------------- */}

        <div className='absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/50'></div>

        {/* ---------------- text ------------------- */}

        <h2 className='absolute inset-0 bg-black/5 flex items-center uppercase justify-center text-white font-heading text-[20px] 
            tracking-wider text-center opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100
             group-hover:translate-y-0'
        >
            {title}
        </h2>
    </div>
  )
}

export default ClassesHomeCard