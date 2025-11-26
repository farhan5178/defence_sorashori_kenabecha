// ProductItem.jsx
import React, { useState } from "react";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { AiOutlineFullscreen } from "react-icons/ai";
import { FaRegHeart } from "react-icons/fa6";
import ProductModal from "../ProductModal";

const ProductItem = (props) => {

  const [isOpenProductModal, setIsOpenProductModal] = useState(false);

  // View product details modal open
  const viewProductDetails = () => {
    setIsOpenProductModal(true);
  };

  // Close modal
  const closeProductModal = () => {
    setIsOpenProductModal(false);
  };

  return (
    <>
      {/* Product Item Wrapper */}
      <div className={`productItem ${props.itemView}`}>

        {/* Image */}
        <div className="imgWrapper">

          <img
            src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/68d22b19d26766443de630bb_6683ec639f69bc6485cf8e46_soft%20drinks%202_300.webp"
            className="w-100"
            alt="Product"
          />

          {/* Discount Badge */}
          <span className="badge bg-primary product-badge">
            ২৮% ছাড়
          </span>

          {/* Hover Actions */}
          <div className="actions">
            <Button onClick={viewProductDetails}>
              <AiOutlineFullscreen />
            </Button>

            <Button>
              <FaRegHeart style={{ fontSize: "20px" }} />
            </Button>
          </div>
        </div>

        {/* Info Section */}
        <div className="info">
          <h4>রেড বুল</h4>

          <span className="text-success d-block">স্টকে আছে</span>

          <Rating
            className="mt-2 mb-2"
            name="customized-10"
            defaultValue={2}
            max={5}
            size="small"
            precision={0.5}
          />

          {/* Price */}
          <div className="d-flex">
            <span className="oldPrice">৳ ১৫০.০০</span>
            <span className="netPrice text-danger ms-2">৳ ১৩০.০০</span>
          </div>
        </div>

      </div>

      {/* Modal */}
      {isOpenProductModal && (
        <ProductModal open={isOpenProductModal} onClose={closeProductModal} />
      )}
    </>
  );
};

export default ProductItem;
