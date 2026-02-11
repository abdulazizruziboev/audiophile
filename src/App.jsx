import { useState, useEffect } from 'react'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Features from './Components/Features';
import About from './Components/About';
import Footer from './Components/Footer';
import Loader from './Components/Loader';
import ErrorBox from './Components/ErrorBox';


const navLinks = {
  en: [
    { text: "home" },
    { text: "headphones" },
    { text: "speakers" },
    { text: "earphones" },
  ],
  uz: [
    { text: "bosh sahifa" },
    { text: "quloqchinlar" },
    { text: "karnaylar" },
    { text: "ichki naushniklar" },
  ],
  ru: [
    { text: "главная" },
    { text: "наушники" },
    { text: "колонки" },
    { text: "вкладыши" },
  ],
  ko: [
    { text: "홈" },
    { text: "헤드폰" },
    { text: "스피커" },
    { text: "이어폰" },
  ],
  zh: [
    { text: "首页" },
    { text: "头戴耳机" },
    { text: "音箱" },
    { text: "入耳式耳机" },
  ],
  tr: [
    { text: "ana sayfa" },
    { text: "kulaklık" },
    { text: "hoparlör" },
    { text: "kulak içi kulaklık" },
  ],
  es: [
    { text: "inicio" },
    { text: "auriculares" },
    { text: "altavoces" },
    { text: "auriculares internos" },
  ],
};


const selectLanguages = [
  { text: "English", value: "en" },
  { text: "O‘zbek", value: "uz" },
  { text: "한국어", value: "ko" },
  { text: "Русский", value: "ru" },
  { text: "中文", value: "zh" },
  { text: "Türkçe", value: "tr" },
  { text: "Español", value: "es" },
] 

const localData=
  {
    hero:{
      buttonText: {
      en: "add to cart",
      uz: "savatga qo‘shish",
      ko: "장바구니에 추가",
      ru: "добавить в корзину",
      zh: "加入购物车",
      tr: "sepete ekle",
      es: "añadir al carrito"
    }
    },
    features: {
      en: { title: "features" },
      uz: { title: "xususiyatlar" },
      ru: { title: "особенности" },
      ko: { title: "기능" },
      zh: { title: "功能" },
      tr: { title: "özellikler" },
      es: { title: "características" },
    },
    inTheBox: {
      en: { title: "in the box" },
      uz: { title: "qutida" },
      ru: { title: "в коробке" },
      ko: { title: "구성품" },
      zh: { title: "包装清单" },
      tr: { title: "kutuda" },
      es: { title: "en la caja" },
    },
    about: {
    title: {
      en: { first: "bringing you the", marked: "best", next: "audio gear" },
      uz: { first: "sizga taqdim etamiz", marked: "eng zo‘r", next: "audio jihozlarni" },
      ko: { first: "최고의", marked: "오디오", next: "장비를 제공합니다" },
      ru: { first: "предлагаем вам", marked: "лучшее", next: "аудиооборудование" },
      zh: { first: "为您带来", marked: "最佳", next: "音频设备" },
      tr: { first: "size sunuyoruz", marked: "en iyi", next: "ses ekipmanlarını" },
      es: { first: "te ofrecemos el", marked: "mejor", next: "equipo de audio" }
    },
    text: {
      en: "Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.",

      uz: "Nyu-York shahrining markazida joylashgan Audiophile — yuqori sifatli quloqchinlar, naushniklar, karnaylar va audio aksessuarlar uchun yetakchi do‘kondir. Bizda mahsulotlarimizni ko‘rib chiqish va sinab ko‘rish uchun katta ko‘rgazma zali hamda hashamatli demo xonalari mavjud. Portativ audio jihozlarni xarid qilish uchun eng yaxshi joyni yaratayotgan ajoyib jamoamiz bilan tanishish uchun do‘konimizga tashrif buyuring.",

      ko: "뉴욕 중심부에 위치한 Audiophile은 고급 헤드폰, 이어폰, 스피커 및 오디오 액세서리를 제공하는 최고의 매장입니다. 다양한 제품을 직접 살펴보고 체험할 수 있도록 넓은 쇼룸과 프리미엄 시연 공간을 갖추고 있습니다. 휴대용 오디오 장비를 구매하기에 가장 좋은 장소인 Audiophile을 만들어 가는 멋진 사람들을 만나보세요.",

      ru: "Расположенный в самом сердце Нью-Йорка, Audiophile — это ведущий магазин высококачественных наушников, гарнитур, колонок и аудиоаксессуаров. У нас есть просторный шоурум и роскошные демонстрационные комнаты, где вы можете ознакомиться с широким ассортиментом продукции и протестировать её. Загляните к нам, чтобы познакомиться с замечательной командой, которая делает Audiophile лучшим местом для покупки портативной аудиотехники.",

      zh: "Audiophile 位于纽约市中心，是高端耳机、入耳式耳机、音箱及音频配件的首选商店。我们拥有宽敞的展示厅和豪华的试听室，让您可以浏览并体验丰富的产品系列。欢迎到店与打造 Audiophile、使其成为购买便携音频设备最佳之地的优秀团队见面。",

      tr: "New York’un kalbinde yer alan Audiophile, üst düzey kulaklıklar, hoparlörler ve ses aksesuarları için önde gelen bir mağazadır. Geniş bir showroomumuz ve ürünlerimizi keşfedip deneyimleyebileceğiniz lüks demo odalarımız bulunmaktadır. Taşınabilir ses ekipmanları satın almak için en iyi yer olan Audiophile’i mümkün kılan harika ekibimizle tanışmak için mağazamıza uğrayın.",

      es: "Ubicada en el corazón de la ciudad de Nueva York, Audiophile es la tienda líder en auriculares, audífonos, altavoces y accesorios de audio de alta gama. Contamos con una amplia sala de exposición y lujosas salas de demostración para que explores y experimentes nuestra gran variedad de productos. Visita nuestra tienda y conoce a las increíbles personas que hacen de Audiophile el mejor lugar para comprar tu equipo de audio portátil."
    }
    },
    footer:{
      text: {
          en: "Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.",

          uz: "Audiophile — barcha audio ehtiyojlaringizni qondiradigan yagona maskan. Biz musiqa ixlosmandlari va ovoz mutaxassislaridan iborat kichik jamoamiz, shaxsiy audio tajribangizdan maksimal darajada foydalanishingizga yordam berishga bag‘ishlanganmiz. Demo markazimizga tashrif buyuring — haftaning 7 kuni ochiqmiz.",

          ko: "Audiophile은 여러분의 모든 오디오 요구를 충족시키는 원스톱 공간입니다. 우리는 음악을 사랑하는 사람들과 사운드 전문가들로 이루어진 작은 팀으로, 개인 오디오 경험을 최대한 활용할 수 있도록 돕는 데 전념하고 있습니다. 데모 시설에 방문해 보세요 — 주 7일 운영합니다.",

          ru: "Audiophile — это универсальное место, где вы можете удовлетворить все свои аудиопотребности. Мы небольшая команда любителей музыки и специалистов по звуку, стремящихся помочь вам получить максимум от персонального аудио. Приходите в наш демонстрационный центр — мы открыты 7 дней в неделю.",

          zh: "Audiophile 是满足您所有音频需求的一站式商店。我们是一支由音乐爱好者和声音专家组成的小团队，致力于帮助您充分发挥个人音频体验的潜力。欢迎参观我们的试听中心——我们每周 7 天营业。",

          tr: "Audiophile, tüm ses ihtiyaçlarınızı karşılayan tek durak noktasıdır. Kişisel ses deneyiminizden en iyi şekilde yararlanmanıza yardımcı olmaya adanmış, müzik severler ve ses uzmanlarından oluşan küçük bir ekibiz. Demo alanımızı ziyaret edin — haftanın 7 günü açığız.",

          es: "Audiophile es un punto único para satisfacer todas tus necesidades de audio. Somos un pequeño equipo de amantes de la música y especialistas en sonido dedicados a ayudarte a aprovechar al máximo tu audio personal. Ven a visitar nuestro centro de demostración — estamos abiertos los 7 días de la semana."
      },
      corp: {
        en: "Copyright 2021. All Rights Reserved",
        uz: "Mualliflik huquqi 2021. Barcha huquqlar himoyalangan",
        ko: "저작권 2021. 모든 권리 보유",
        ru: "© 2021. Все права защищены",
        zh: "© 2021。保留所有权利",
        tr: "Telif Hakkı 2021. Tüm hakları saklıdır",
        es: "Copyright 2021. Todos los derechos reservados"
      }
    }
};


function App() {

  const [loader,setLoader] = useState(true);

  const [errorStatus,setErrorStatus] = useState(false);

  if(loader||errorStatus) {
    document.body.classList.add("overflow-hidden");
  } else {
    document.body.classList.remove("overflow-hidden");
  }

  function startLoader() {setLoader(true)}

  const [currentLanguage,setCurrentLanguage] = useState('en');
  
  const [currentData,setCurrentData] = useState({});
  
  useEffect(()=>{
    fetch(`https://json-api.uz/api/project/multi-languages/${currentLanguage}`)
    .then(res=>res.json()).then(res=>{
      setCurrentData(res.data[0])
      setLoader(false);
    }).catch(err=>{
      console.log(err);
      setErrorStatus(true);
    });
  },[currentLanguage]);

  
  
  return (
    <>

    {
      loader&&<Loader/>
    }

    {
      errorStatus&&<ErrorBox/>
    }

    <Header
      links={navLinks[currentLanguage]}
      languages={selectLanguages}
      currentLanguage={currentLanguage}
      onLanguageChange={setCurrentLanguage}
      onLoaderChanger={startLoader}
    />

    <Hero
      title={currentData['name']}
      text={currentData['description']}
      buttonText={localData?.hero?.buttonText?.[currentLanguage]}
    />
    
    <Features 
      includes={currentData?.["includes"]}
      title={localData?.features?.[currentLanguage]?.title?localData.features[currentLanguage]?.title:"features"}
      text={currentData["features"]}
      secondTitle={localData?.inTheBox?.[currentLanguage]?.title?localData.inTheBox[currentLanguage].title:"in the box"}
    />

    <About
      title={localData?.about?.title?.[currentLanguage]?localData?.about?.title?.[currentLanguage]:{ first: "bringing you the", marked: "best", next: "audio gear" }}
      text={localData?.about?.text?.[currentLanguage]?localData?.about?.text?.[currentLanguage]:"Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment."}
    />
  
    <Footer
      links={navLinks[currentLanguage]}
      text={localData?.footer?.text?.[currentLanguage]?localData?.footer?.text?.[currentLanguage]:"Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week."}
      textCorp={localData?.footer?.corp?.[currentLanguage]?localData?.footer?.corp?.[currentLanguage]:"Copyright 2021. All Rights Reserved"}
    />

    </>
  )
}

export default App
