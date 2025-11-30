import { Link } from "react-router-dom";
import Rating from '@mui/material/Rating';
import QuantityBox from "../../Components/QuantityBox";
import { IoIosClose } from "react-icons/io";
import Button from '@mui/material/Button';
import { BsCartPlusFill } from "react-icons/bs";


const Cart = () => {
    return (
        <>
        <section className="section cartPage">
            <div className="container">
                 <h2 className="hd mb-1">কেনাকাটার ঝুড়ি</h2>
                        <p>আপনার কার্টে <b className="text-red">৩</b>টি পণ্য রয়েছে</p>
                <div className="row">
                    <div className="col-md-9 pr-5">

                       

                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th width="35%">পণ্যের বিবরণ</th>
                                        <th width="15%" >মূল্য</th>
                                        <th width="25%">পরিমাণ</th>
                                        <th width="15%" >মোট</th>
                                        <th width="10%">মুছুন</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td width="35%">
                                            <Link to="/product/1">
                                                <div className="d-flex align-items-center cartItemimgWrapper">
                                                    <div className="imgWrapper">
                                                        <img
                                                            src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/product-1-1.jpg"
                                                            className="w-100"
                                                        />
                                                    </div>

                                                    <div className="info px-3">
                                                        <h6>বাশমতি চাল</h6>
                                                        <Rating
                                                            name="read-only"
                                                            value={4.5}
                                                            readOnly
                                                            precision={0.5}
                                                            size="small"
                                                        />
                                                    </div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td width="25%"><QuantityBox/></td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td>
                                            <span width="10%" className="remove">
                                                <IoIosClose />
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                                 <tbody>
                                    <tr>
                                        <td width="35%">
                                            <Link to="/product/1">
                                                <div className="d-flex align-items-center cartItemimgWrapper">
                                                    <div className="imgWrapper">
                                                        <img
                                                            src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/product-1-1.jpg"
                                                            className="w-100"
                                                        />
                                                    </div>

                                                    <div className="info px-3">
                                                        <h6>বাশমতি চাল</h6>
                                                        <Rating
                                                            name="read-only"
                                                            value={4.5}
                                                            readOnly
                                                            precision={0.5}
                                                            size="small"
                                                        />
                                                    </div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td width="25%"><QuantityBox/></td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td>
                                            <span width="10%" className="remove">
                                                <IoIosClose />
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                                 <tbody>
                                    <tr>
                                        <td width="35%">
                                            <Link to="/product/1">
                                                <div className="d-flex align-items-center cartItemimgWrapper">
                                                    <div className="imgWrapper">
                                                        <img
                                                            src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/product-1-1.jpg"
                                                            className="w-100"
                                                        />
                                                    </div>

                                                    <div className="info px-3">
                                                        <h6>বাশমতি চাল</h6>
                                                        <Rating
                                                            name="read-only"
                                                            value={4.5}
                                                            readOnly
                                                            precision={0.5}
                                                            size="small"
                                                        />
                                                    </div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td width="25%"><QuantityBox/></td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td>
                                            <span width="10%" className="remove">
                                                <IoIosClose />
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                                 <tbody>
                                    <tr>
                                        <td width="35%">
                                            <Link to="/product/1">
                                                <div className="d-flex align-items-center cartItemimgWrapper">
                                                    <div className="imgWrapper">
                                                        <img
                                                            src="https://wp.alithemes.com/html/nest/demo/assets/imgs/shop/product-1-1.jpg"
                                                            className="w-100"
                                                        />
                                                    </div>

                                                    <div className="info px-3">
                                                        <h6>বাশমতি চাল</h6>
                                                        <Rating
                                                            name="read-only"
                                                            value={4.5}
                                                            readOnly
                                                            precision={0.5}
                                                            size="small"
                                                        />
                                                    </div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td width="25%"><QuantityBox/></td>
                                        <td width="15%">৳ ১৩০.০০</td>
                                        <td>
                                            <span width="10%" className="remove">
                                                <IoIosClose />
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                    </div>

                    <div className="col-md-3">
                        {/* Right Sidebar */}

                        <div className="card border p-3 cartDetails">
                            <h4>অর্ডার সংক্ষিপ্ত বিবরণ</h4>
                            <div className="d-flex align-items-center mb-3">
                                <span>সাবটোটাল</span>
                                <span className="ms-auto text-red font-weight-bold">৳ ৩৯০.০০</span>

                            </div>
                            <div className="d-flex align-items-center mb-3">
                                <span>ডেলিভারি চার্জ</span>
                                <span className="ms-auto "><b>Free</b></span>

                            </div>
                            <div className="d-flex align-items-center mb-3">
                                <span>গন্তব্য স্থান</span>
                                <span className="ms-auto "><b>ঢাকা</b></span>

                            </div>
                            
                            <div className="d-flex align-items-center">
                                <span>সর্বমোট</span>
                                <span className="ms-auto text-red font-weight-bold">৳ ৩৯০.০০</span>

                            </div>
                            <br />
                             <Button className="btn-blue btn-lg btn-big "><BsCartPlusFill />কার্টে যুক্ত করুন </Button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        </>
    )
}

export default Cart;
