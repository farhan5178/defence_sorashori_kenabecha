import React from "react";
import banner1 from "../../assets/images/banner1.jpg";
import banner2 from "../../assets/images/banner2.png";
import banner3 from "../../assets/images/banner3.png";
import banner4 from "../../assets/images/banner4.png";
import newslatter from "../../assets/images/coupon.webp";
import HomeBanner from "../../Components/HomeBanner";
import Button from '@mui/material/Button';
import { IoMdArrowForward } from "react-icons/io";
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation} from 'swiper/modules';
import Rating from '@mui/material/Rating';
import { AiOutlineFullscreen } from "react-icons/ai";
import ProductItem from "../../Components/ProductItem";
import HomeCat from "../../Components/HomeCat";
import { IoMailOpenOutline } from "react-icons/io5";









const Home = () => {

  var productSliderOptions = {
    dots: true,
    infinite: false,   
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
   
  };
  return (
    <>
    <HomeBanner />

   <HomeCat />

    <section className="homeProducts">
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <div className="sticky">
              <div className="banner">
              <img src={banner1} className="cursor w-100"/>
            </div>

            <div className="banner mt-4 ">
              <img src={banner2} className="cursor w-100"/>
            </div>
            </div>
          </div>

           <div className="col-md-9 productRow">
  <div className="d-flex align-items-center">
    <div className="info w-75">
      <h3 className="mb-0 hd">সেরা বিক্রিত পণ্য</h3>
      <p className="text-light text-sml mb-0">
        আপনার জন্য বাছাই করা জনপ্রিয় ও সেরা বিক্রিত পণ্যগুলো এক জায়গায়।
      </p>
    </div>
    <Button className="viewAllBtn ms-auto">
      সব দেখুন <IoMdArrowForward className="" />
    </Button>
  </div>
    <div className="product_row w-100 mt-2">
     <Swiper
      slidesPerView={4}
      spaceBetween={0}
      pagination={{ clickable: true }}
      navigation={true}
      modules={[Navigation]}
      className="mySwiper"
    >
      <SwiperSlide>
       <ProductItem />
      </SwiperSlide>
       <SwiperSlide>
       <ProductItem />
      </SwiperSlide>
       <SwiperSlide>
       <ProductItem />
      </SwiperSlide>
       <SwiperSlide>
       <ProductItem />
      </SwiperSlide>
       <SwiperSlide>
       <ProductItem />
      </SwiperSlide>

      
       
    </Swiper>

    </div>


  <div className="d-flex align-items-center mt-5">
    <div className="info w-75">
      <h3 className="mb-0 hd">নতুন পণ্য</h3>
      <p className="text-light text-sml mb-0">
       আপনার জন্য বাছাই করা নতুন এবং সর্বশেষ যোগ হওয়া পণ্যগুলো এক জায়গায়। সাম্প্রতিক এবং নতুন পণ্যসমূহ এক নজরে দেখুন
      </p>
    </div>
    <Button className="viewAllBtn ms-auto">
      সব দেখুন <IoMdArrowForward className="" />
    </Button>
  </div>
    <div className="product_row productRow2 w-100 mt-4 d-flex ">
    <ProductItem />
     <ProductItem />
      <ProductItem />
       <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />

    </div>


    <div className="d-flex mt-4 mb-5 bannerSec">
      <div className="banner  ">
              <img src={banner3} className="cursor w-100"/>
            </div>
            <div className="banner  ">
              <img src={banner4} className="cursor w-100"/>
            </div>
    </div>


</div>

        </div>
      </div>
    </section>

   <section  className="newsLetterSection mt-3 mb-3 d-flex align-items-center">
    <div className="container">
      <div className="row">
        <div className="col-md-6">

          <p className="text-white mb-1"> ২০% ছাড়! আপনার প্রথম কেনাকাটায় </p>
          <h3 className="text-white ">আমাদের নিউজলেটারে যোগ দিন এবং পান....</h3>
          <p className="text-light">আমাদের ইমেইল সাবস্ক্রিপশনে যোগ দিন   <br />অফার, প্রমোশন ও কুপনের আপডেট পেতে </p>


          <form>
            <IoMailOpenOutline />

            <input type="email" placeholder="আপনার ইমেইল লিখুন" className=""/>
            <Button>সাবস্ক্রাইব করুন</Button>
          </form>

        </div>
        <div className="col-md-6">
          <img src={newslatter} className=""/> 

        </div>

      </div>
      </div>  

   </section>

   




    </>
  );
};

export default Home;
