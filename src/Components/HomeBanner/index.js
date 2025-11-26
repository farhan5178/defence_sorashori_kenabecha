import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import slidebanner1 from "../../assets/images/slidebanner1.webp";
import slidebanner2 from "../../assets/images/slidebanner2.webp";
import slidebanner3 from "../../assets/images/slidebanner3.webp";
import slidebanner4 from "../../assets/images/slidebanner4.webp";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const HomeBanner = () => {
  const settings = {
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    loop: true,
    speed: 500,
  };

  return (
    <div className="container mt-3">
      <div className="homeBannerSection">
        <Swiper
          slidesPerView={1}
          spaceBetween={15}
          navigation={true}
          loop={false}
          autoplay={{
            delay:2500,
            disableOnInteraction:false,
          }}
          modules={[Navigation, Autoplay]}
        >
          <SwiperSlide>
            <div className="item">
              <img src={slidebanner1} alt="Banner 1" className="w-100" />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item">
              <img src={slidebanner2} alt="Banner 2" className="w-100" />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="item">
              <img src={slidebanner3} alt="Banner 3" className="w-100" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item">
              <img src={slidebanner4} alt="Banner 4" className="w-100" />
            </div>
          </SwiperSlide>

         

          
        </Swiper>
      </div>
    </div>
  );
};

export default HomeBanner;
