// src/views/Home/Home.jsx
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CategoryMenu from './CategoryMenu.jsx';
import Banner from './Banner.jsx';
import FlashSale from './FlashSale.jsx';
import ProductSection from './ProductSection.jsx';
import TopCategoryTabs from './TopCategoryTabs.jsx';
import QuickLinks from './QuickLinks.jsx';
import NewsSection from './NewsSection.jsx';


import adSamsung from '../../assets/image/left-banner-1.png';
import longBanner1 from '../../assets/image/long-banner-1.jpg';
import longBanner2 from '../../assets/image/long-banner-2.jpg';
import longBanner3 from '../../assets/image/long-banner-3.png';
import longBanner4 from '../../assets/image/long-banner-4.png';
import longBanner5 from '../../assets/image/long-banner-5.png';


import bgGalaxy from '../../assets/image/background-galaxy.jpg';

function Home() {
  return (
    <div 
      className="min-h-screen w-full font-sans overflow-x-hidden flex justify-center" 
      style={{
        backgroundImage: `url(${bgGalaxy})`,
        backgroundSize: 'cover',             
        backgroundPosition: 'center top',    
        backgroundAttachment: 'fixed',       
        backgroundColor: '#111', 
        paddingBottom: '10px'
      }}
    >
      

      <div className="
          relative z-10 
          bg-[#f4f6f8]              
          w-[98%] max-w-[1300px]                 
          shadow-[0_0_50px_rgba(0,0,0,0.8)] 
          overflow-hidden           
          flex flex-col
      ">

        <div className="flex-1 w-full max-w-[1350px] mx-auto pt-4 px-3 lg:px-4 pb-8 flex gap-4">
          
          <div className="hidden lg:flex flex-col gap-4 w-[230px] flex-shrink-0">
               <CategoryMenu />
               
               <div className="flex flex-col space-y-4 w-full">
                   <div className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <img src={adSamsung} alt="Quảng cáo" className="w-full h-auto object-cover block"/>
                   </div>
                   <div className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <img src={longBanner1} alt="Banner 1" className="w-full h-auto object-cover block"/>
                   </div>
                   <div className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <img src={longBanner2} alt="Banner 2" className="w-full h-auto object-cover block"/>
                   </div>
                   <div className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <img src={longBanner3} alt="Banner 3" className="w-full h-auto object-cover block"/>
                   </div>
                   <div className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <img src={longBanner4} alt="Banner 4" className="w-full h-auto object-cover block"/>
                   </div>
                   <div className="w-full rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer">
                      <img src={longBanner5} alt="Banner 5" className="w-full h-auto object-cover block"/>
                   </div>
               </div>
          </div>

          <div className="flex-1 min-w-0">
            <Banner />
            <div className="mt-4"><TopCategoryTabs /></div>
            <FlashSale />
            <ProductSection title="Điện thoại nổi bật" categoryId="cate001" />
            <ProductSection title="Tablet nổi bật" categoryId="cate002" />
            <ProductSection title="Laptop nổi bật" categoryId="cate003" />
            <QuickLinks />
            <NewsSection />
          </div>
        </div>


      </div>
    </div>
  );
}

export default Home;