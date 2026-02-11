export default function Header({ links, languages, currentLanguage, onLanguageChange , onLoaderChanger}) {
  return (
    <header className='w-full min-h-[97px] bg-black flex justify-center items-center'>
      <div className='max-w-[1124px] w-full mx-auto flex justify-between items-center'>
        <a href="#">
          <img src="/logo.svg" alt="" aria-hidden="true" height="25px" width="143px" />
        </a>

        <nav className='text-white flex gap-9 uppercase font-bold text-[13px]'>
          {links.map((el, inx) => (
            <a key={inx} href="#" className='transition-opacity duration-300 hover:opacity-80 tracking-[1.2px]'>
              {el.text}
            </a>
          ))}
        </nav>

          <div className="flex gap-1">
            <img src={`/flags/${currentLanguage}.svg`} className="rounded-[2px]" height="20px" width="20px" />
            <select
              className='text-white cursor-pointer font-bold text-[13px]'
              value={currentLanguage}
              onChange={(e) => {onLanguageChange(e.target.value);onLoaderChanger()}}
            >
              {languages.map(({ text, value }, inx) => (
                <option key={inx} value={value} className='bg-black'>
                  {text}
                </option>
              ))}
            </select>
          </div>
      </div>
    </header>
  )
}
