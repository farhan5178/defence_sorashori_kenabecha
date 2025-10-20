import React from "react";
import banner1 from "../../assets/images/banner1.jpg";
import HomeBanner from "../../Components/HomeBanner";
import Button from '@mui/material/Button';
import { IoMdArrowForward } from "react-icons/io";
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation} from 'swiper/modules';
import Rating from '@mui/material/Rating';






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

    <section className="homeProducts">
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <div className="banner">
              <img src={banner1} className="cursor w-100"/>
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
    <div className="product_row w-100 mt-4">
     <Swiper
      slidesPerView={4}
      spaceBetween={30}
      pagination={{ clickable: true }}
      modules={[Navigation]}
      className="mySwiper"
    >
      <SwiperSlide>
        <div className="item productItem">
          <div className="imgWrapper">
            <img
              src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
              className="w-100"
              alt="Product"
            />
          </div>
          <div className="info">
             <h4> রেড বুল</h4>
          <span className="text-success d-block"> স্টকে আছে</span>
            <Rating className="mt-2mb-2" name="customized-10" defaultValue={2} max={5} size="small" precision={0.5} />
          </div>
         
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="item productItem">
          <div className="imgWrapper">
            <img
              src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
              className="w-100"
              alt="Product"
            />
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="item productItem">
          <div className="imgWrapper">
            <img
              src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
              className="w-100"
              alt="Product"
            />
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="item productItem">
          <div className="imgWrapper">
            <img
              src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
              className="w-100"
              alt="Product"
            />
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="item productItem">
          <div className="imgWrapper">
            <img
              src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
              className="w-100"
              alt="Product"
            />
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="item productItem">
          <div className="imgWrapper">
            <img
              src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
              className="w-100"
              alt="Product"
            />
          </div>
        </div>
      </SwiperSlide>

      {/* Repeat more slides as needed */}
    </Swiper>

    </div>
</div>

        </div>
      </div>
    </section>
    </>
  );
};

export default Home;
