import { useState } from "react"

export default function Hero({title,text,buttonText}) {
  const [cartCount,setCartCount] = useState(0);
  return (
    <div className='w-full flex justify-center items-center pt-40 pb-20'>
       <div className='max-w-[1124px] w-full mx-auto flex justify-between items-center'>
        <img src="/src/assets/imgs/headphone.svg" alt="" aria-hidden="true"/>
        <div className="max-w-[445px] w-full flex flex-col gap-12">
            <h1 className="text-[44px] font-bold tracking-[1.43px] leading-none">{title??"...."}</h1>
            <p className="text-[16px] text-[#0005]">{text??`....`}</p>
            <b className="text-[18px]">$ 1,750</b>
            <div className="flex gap-4">
                <div className='min-w-[120px] min-h-[48px] flex justify-around items-center bg-[#F1F1F1] select-none'>
                    <button className='cursor-pointer transition-colors duration-300 active:bg-[#ddd] hover:bg-[#ddd5] w-[20px] h-[20px] flex items-center justify-center rounded-full' onClick={()=>setCartCount(cartCount-1)} style={{
                        pointerEvents: (cartCount>0)?"all":"none",
                    }}>-</button>
                    <span className='font-bold text-[13px]'>{cartCount}</span>
                    <button className='cursor-pointer transition-colors duration-300 active:bg-[#ddd] hover:bg-[#ddd5] w-[20px] h-[20px] flex items-center justify-center rounded-full' onClick={()=>setCartCount(cartCount+1)}>+</button>
                </div>
                <button className="uppercase bg-[#D87D4A] transition-colors duration-300 cursor-pointer text-white text-[13px] font-bold min-h-[48px] px-10 hover:bg-[#b85821] active:bg-[#8d3604]">
                    {buttonText}
                </button>
            </div>
        </div>
       </div>
    </div>
  )
}
