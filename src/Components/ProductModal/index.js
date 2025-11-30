import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { CiHeart } from "react-icons/ci";
import { IoIosGitCompare } from "react-icons/io";
import { IoCloseOutline } from "react-icons/io5";
import QuantityBox from "../QuantityBox";
import { BsCartPlusFill } from "react-icons/bs";


import "react-medium-image-zoom/dist/styles.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import ProductZoom from "../ProductZoom";

const ProductModal = ({ open, onClose }) => {


  

 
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
                
       <ProductZoom />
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
              <BsCartPlusFill />কার্টে যুক্ত করুন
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

