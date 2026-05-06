import React from 'react'

const MapLocation = () => {
  return (
     <div className='bg-transparent flex flex-col gap-9 '>
        <h4 className='tracking-wide bg-transparent font-heading lg:max-w-sm text-white font-semiboldbold text-[24px] uppercase'>
            Map Location
        </h4>        
        <div className="w-24 h-[2px] -mt-8 bg-gradient-to-r from-[#E10600] to-[#22272e]" />
        <div className='bg-transparent flex flex-col gap-y-4 text-[14px] '>
              <div className="w-full h-[220px] rounded-lg overflow-hidden shadow-lg">
                    <iframe
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d63058.98417306596!2d7.0590152!3d8.954955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e0!3m2!1sen!2sng!4v1765180133715!5m2!1sen!2sng"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    ></iframe>
               </div>
            
        </div>
       

</div>

  )
}

export default MapLocation