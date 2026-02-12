export default function Features({title,text,includes,secondTitle}) {
  return (
    <div className='w-full flex justify-center items-center py-20'>
        <div className='max-w-[1124px] w-full mx-auto flex justify-between items-start'>
            <div className='flex flex-col gap-[45px] max-w-[635px] mb-auto'>        
                <h2 className='font-bold text-[32px] uppercase'>{title??"....."}</h2>
                <p className='text-[#0005] text-[15px]'>{text??".............."}</p>
            </div>
            <div className='mb-auto max-w-[350px] w-full flex flex-col gap-[45px]'>
                <h2 className='font-bold text-[32px] uppercase'>{secondTitle??"...."}</h2>
                <ul>
                    {
                        includes?.map((el,inx)=>{
                            return <li key={inx} className='flex gap-[24px] text-[15px]'>
                                <span className='text-[#D87D4A] font-bold'>
                                    {el['quantity']}x
                                </span>
                                <span className='opacity-50'>
                                    {el['item']}
                                </span>
                            </li>
                        }) ?? "..................."
                    }
                </ul>
            </div>
        </div>
    </div>
  )
}
