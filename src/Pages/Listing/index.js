// Listing.jsx
import Sidebar from "../../Components/Sidebar";
import Button from '@mui/material/Button';
import { IoIosMenu } from "react-icons/io";
import { PiCirclesFourFill } from "react-icons/pi";
import { CgMenuGridO } from "react-icons/cg";
import { RxGrid } from "react-icons/rx";
import { FaAngleDown } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from "react";
import ProductItem from "../../Components/ProductItem";
import Pagination from '@mui/material/Pagination';


const Listing = () => {

    // view type (one, two, three, four)
    const [productView, setProductView] = useState('four');
    
    const [anchorEl, setAnchorEl] = useState(null);
    const openDropDown = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            <section className="product_Listing_page">
                <div className="container">
                    <div className="productListing d-flex">
                        {/* Sidebar */}
                        <Sidebar />

                        <div className="content_right">

                            {/* Banner */}
                            <img 
                                src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/67b1770db43a072aa2c0a6b7_big%20Banner%20(1)_1552.jpeg" 
                                className="w-100" 
                                style={{ borderRadius: '8px' }} 
                                alt="banner" 
                            />

                            {/* View select + dropdown */}
                            <div className="showBy ms-3 mb-3 d-flex align-items-center">
                                
                                {/* Grid Style Buttons */}
                                <div className="d-flex align-items-center btnWrapper">
                                    <Button className={productView === 'one' && 'act' } onClick={() => setProductView('one')}><IoIosMenu /></Button>
                                    <Button className={productView === 'two'&& 'act'  } onClick={() => setProductView('two')}><PiCirclesFourFill /></Button>
                                    <Button className={productView === 'three'&& 'act'   } onClick={() => setProductView('three')}><CgMenuGridO /></Button>
                                    <Button className={productView === 'four' && 'act'    } onClick={() => setProductView('four')}><RxGrid /></Button>
                                </div>

                                {/* Show per page dropdown */}
                                <div className="ms-auto showByFilter">
                                    <Button onClick={handleClick}>
                                        দেখুন ৯ <FaAngleDown />
                                    </Button>

                                    <Menu
                                        className="w-100 showPerPageDropdown"
                                        id="basic-menu"
                                        anchorEl={anchorEl}
                                        open={openDropDown}
                                        onClose={handleClose}
                                        MenuListProps={{
                                            'aria-labelledby': 'basic-button',
                                        }}
                                    >
                                        <MenuItem onClick={handleClose}>10</MenuItem>
                                        <MenuItem onClick={handleClose}>20</MenuItem>
                                        <MenuItem onClick={handleClose}>30</MenuItem>
                                        <MenuItem onClick={handleClose}>40</MenuItem>
                                        <MenuItem onClick={handleClose}>50</MenuItem>
                                        <MenuItem onClick={handleClose}>60</MenuItem>
                                    </Menu>
                                </div>
                            </div>

                            {/* Products */}
                            <div className="productListing">
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                  <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                  <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                  <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                                <ProductItem itemView={productView} />
                            </div>


                            {/* Pagination */}
                            <div className="d-flex justify-content-center justify-content mt-5">
                                <Pagination count={10} color="primary" size="large" />
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Listing;
