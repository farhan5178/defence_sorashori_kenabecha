
import React from "react";
import Slider from "react-slick";

// Import slick-carousel CSS
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Navigation from "../Header/Navigation";

const HomeBanner = () => {
   var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
  };
  return (
    <div className="homeBannerSection">

         <Slider {...settings}>

            <div className="item">
                <img src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68c28572cc6524db2e9cd418_681b31444627ed704a817a7b_668681ca0b15b6fc211b0d4f_aci%20banner%20DESKTOP_1552_1552.webp" alt="Banner 1" className="w-100"/>
            </div>

            <div className="item">
                <img src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68c2a9cacc6524db2e3d9050_bkash_Banner_DESKTOP%202_1552.webp" alt="Banner 1" className="w-100"/>
            </div>
             
             <div className="item">
                <img src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/679b4b026f42bdb0a6494a20_Spice_Web_1552.webp" alt="Banner 1" className="w-100"/>
            </div>

            <div className="item">
                <img src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68ac4d9439471c24225be4db_uniliver%20banner_desktop_1552.webp" alt="Banner 1" className="w-100"/>
            </div>

            <div className="item">
                <img src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68cc562bd26766443ddd8dcf_detegent_Banner_DESKTOP%20(1)_1552.webp" alt="Banner 1" className="w-100"/>
            </div>

            <div className="item">
                <img src="https://d2t8nl1y0ie1km.cloudfront.net/images/6821e0632b1e82ff001a32d7_Web-Banner_1536-X-261px.webp" alt="Banner 1" className="w-100"/>
            </div>

            
            </Slider>
        </div>
  );
};

export default HomeBanner;
