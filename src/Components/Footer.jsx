export default function Footer({ links , text , textCorp}) {
  const socialLinks = [
    {img:"/facebook.svg"},
    {img:"/twitter.svg"},
    {img:"/instagram.svg"}
  ]
  return (
    <footer className='w-full min-h-[365px] bg-black flex justify-center items-start py-[75px] mt-20'>
      <div className='max-w-[1124px] w-full mx-auto flex justify-between items-start flex-col gap-[45px]'>
        <div className="flex justify-between w-full items-end">
        <a href="#" className="w-[143px] h-[25px]">
          <img src="/logo.svg" alt="" aria-hidden="true" height="25px" width="143px" />
        </a>
        <ul  className='text-white flex gap-9 uppercase font-bold text-[13px]'>
          {
          links.map((el, inx) => (
            <li key={inx}> 
              <a key={inx} href="#" className='transition-opacity duration-300 hover:opacity-80 tracking-[1.2px]'>
              {el.text}
              </a>
            </li>
          ))
          }
        </ul>
        </div>
        <div className="flex justify-between w-full items-end">
          <p className="text-[#fff5] text-[15px] max-w-[540px]">
            {text}
          </p>
          <div className="flex gap-4 items-center">
            {
              socialLinks.map((el,inx)=>{
                return (
                  <li key={inx}>
                    <a href="#" className="transition-opacity duration-300 hover:opacity-75">
                      <img src={el.img} alt="" aria-hidden="true"/>
                    </a>
                  </li>
                )
              })
            }
          </div>
        </div>
        <p className="text-[#fff5] text-[15px] max-w-[540px]">
          {textCorp}
        </p>
      </div>
    </footer>
  )
}
