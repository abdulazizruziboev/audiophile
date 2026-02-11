
export default function About({title,text}) {
  return (
    <div className='w-full flex justify-center items-center pt-20 pb-20'>
        <div className='max-w-[1124px] w-full mx-auto flex justify-between items-center '>
            <div className="max-w-[445px] w-full flex flex-col gap-[45px]">
                <h2 className="tracking-[1.43px] text-[40px] font-[900] leading-[100%] uppercase">
                    {title.first} <br />
                    <span className='text-[#D87D4A] leading-none'>{title.marked}</span> {title.next}
                </h2>
                <p className="text-[16px] text-[#0005]">
                    {text}
                </p>
            </div>
            <img src="/src/assets/imgs/boy.svg" alt="" className="max-w-[540px] max-h-[588px] w-full h-full" />
        </div>
    </div>
  )
}
