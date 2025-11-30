import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Zoom } from "swiper/modules";


// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/zoom";

const ProductZoom = () => {
  const productImages = [
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-62-768x691.jpg",
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image2-47-768x691.jpg",
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image3-35-768x691.jpg",
  ];

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="productZoom">
      <div className="productZoom position-relative">
        <div className="badge bg-primary">23%</div>

        {/* Main Slider */}
        <Swiper
          modules={[Navigation, Thumbs, Zoom]}
          navigation
          zoom={true}
          spaceBetween={10}
          thumbs={{ swiper: thumbsSwiper }}
          className="zoomSlider zoomSliderBig"
        >
          {productImages.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="swiper-zoom-container">
                <img src={img} className="img-fluid w-100" alt={`product-${i}`} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Thumbs Slider */}
      <Swiper
        onSwiper={setThumbsSwiper}
        modules={[Thumbs]}
        spaceBetween={10}
        slidesPerView={3}
        watchSlidesProgress
        className="zoomSlider mt-2"
      >
        {productImages.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="item productZoom">
              <img src={img} className="img-fluid" alt={`thumb-${i}`} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductZoom;
