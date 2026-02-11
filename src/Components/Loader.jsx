import React from 'react'

export default function Loader() {
  return (
    <div className='fixed inset-0 h-screen w-screen bg-white z-[9999] justify-center items-center flex'>
        <div className="flex flex-row gap-2">
            <div className="w-4 h-4 rounded-full bg-[#D87D4A] animate-bounce [animation-delay:.7s]"></div>
            <div className="w-4 h-4 rounded-full bg-[#D87D4A] animate-bounce [animation-delay:.3s]"></div>
            <div className="w-4 h-4 rounded-full bg-[#D87D4A] animate-bounce [animation-delay:.7s]"></div>
        </div>
    </div>
  )
}
