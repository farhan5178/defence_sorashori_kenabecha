import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { CiHeart } from "react-icons/ci";
import { IoIosGitCompare } from "react-icons/io";
import { IoCloseOutline } from "react-icons/io5";
import QuantityBox from "../QuantityBox";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

const ProductModal = ({ open, onClose }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  

  const productImages = [
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-62-768x691.jpg",
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image2-47-768x691.jpg",
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image3-35-768x691.jpg",
  ];

  return (
    <Dialog open={open} className="productModal" onClose={onClose} maxWidth="lg">
      <Button className="close_" onClick={onClose}>
        <IoCloseOutline />
      </Button>

      <div className="p-3">
        <h4 className="mb-1 font-weight-bold">
          মিনিকেট চাল (Miniket Rice) - ৫ কেজি
        </h4>

        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <span>Brands:</span>
            <span className="ms-2"><b>Welch</b></span>
          </div>
          <Rating value={5} size="small" precision={0.5} readOnly />
        </div>
      </div>

      <hr />

      <div className="row mt-2 productDetailModal">
        {/* Left: Images */}
        <div className="col-md-5">
                
         <div className="productZoom position-relative">
          <div className="badge bg-primary">23%</div>
           <Swiper
            modules={[Navigation, Thumbs]}
            navigation
            thumbs={{ swiper: thumbsSwiper }}
            className="zoomSlider zoomSliderBig"
          >
            {productImages.map((img, i) => (
              <SwiperSlide key={i}>
                <div className="item productZoom">
                  <Zoom>
                    <img src={img} className="img-fluid w-100" alt={`product-${i}`} />
                  </Zoom>
                </div>
                
              </SwiperSlide>
            ))}
          </Swiper>
         </div>

          {/* Thumbnail Slider */}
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

        {/* Right side details */}
        <div className="col-md-7">
         <div  className="d-flex info align-items-center mb-3">
            <span className="oldPrice-lg mr-2 me-2">৳ 600.00</span>
            <span className="netPrice lg text-danger">৳ 450.00</span>


         </div>

         <span className="badge bg-success"> IN Stock</span>
         <p className="mt-3">এই মিনিকেট চালটি স্থানীয় উচ্চমানের ধান থেকে উৎপাদিত। 
    এটি ঝরঝরে, সাদা ও নরম। প্রতিদিনের খাবারের জন্য উপযুক্ত।
    কোনো কেমিক্যাল বা ব্লিচিং ছাড়া প্রক্রিয়াজাত। </p>

          <div className="d-flex align-items-center mt-5">

          <QuantityBox />

            <Button className="btn-blue btn-lg btn-big btn round ms-3">
              Add to Cart
            </Button>
            </div>
            <div className="d-flex align-items-center mt-4 actions">
              <Button className="btn-round btn-sml " variant="outlined"> <CiHeart /> পছন্দে রাখুন</Button>
              <Button className="btn-round btn-sml ms-3" variant="outlined"> <IoIosGitCompare />তুলনা করুন</Button>
            </div>
             

        </div>
      </div>
    </Dialog>
  );
};

export default ProductModal;

