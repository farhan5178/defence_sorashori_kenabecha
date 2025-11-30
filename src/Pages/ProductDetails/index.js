import React, { useState } from "react"; 
import ProductZoom from "../../Components/ProductZoom";
import Rating from '@mui/material/Rating';
import QuantityBox from "../../Components/QuantityBox";
import Button from '@mui/material/Button';
import { BsCart4 } from "react-icons/bs";
import { IoIosGitCompare } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import Tooltip from '@mui/material/Tooltip';
import RelatedProducts from "./RelatedProducts";

const ProductDetails = () => {
  // ✅ currentProduct sample
  const currentProduct = {
    weight: [250, 500, 1000] // গ্রাম
  };

  // ✅ States
  const [activeSize, setActiveSize] = useState(0); // সাইজ সিলেক্ট করার জন্য
  const [activeTab, setActiveTab] = useState(0);   // নিচের ট্যাব (বিবরণ/রিভিউ) পরিবর্তনের জন্য
  
  // ✅ রিভিউ ফর্মের জন্য স্টেট
  const [ratingValue, setRatingValue] = useState(0);
  const [reviewText, setReviewText] = useState("");

  // ✅ রিভিউ সাবমিট ফাংশন
  const handleSubmitReview = () => {
    if (ratingValue === 0 && reviewText === "") {
        alert("দয়া করে রেটিং এবং মতামত দিন!");
        return;
    }
    console.log("Rating:", ratingValue, "Review:", reviewText);
    alert("আপনার রিভিউ জমা দেওয়া হয়েছে! ধন্যবাদ।");
    setReviewText("");
    setRatingValue(0);
  };

  return (
    <>
      <section className="productDetails section">
        <div className="container">
          <div className="row">
            {/* বাম পাশ: প্রোডাক্ট ছবি */}
            <div className="col-md-4 ps-5 pe-5">
              <ProductZoom />
            </div>

            {/* ডান পাশ: প্রোডাক্টের বিস্তারিত তথ্য */}
            <div className="col-md-7 ps-5">
              <h2 className="hd">
                বাসমতি চাল তার সুগন্ধ, লম্বা দানা এবং নরম টেক্সচারের জন্য বিশ্বের অন্যতম প্রিমিয়াম চাল।
              </h2>

              <ul className="list list-inline d-flex align-items-center">
                <li className="list-inline-item">
                  <div className="d-flex align-items-center">
                    <span className="text-light me-2"> ব্র্যান্ড :</span>
                    <span>প্রিমিয়াম রাইস</span>
                  </div>
                </li>

                <li className="list-inline-item">
                  <div className="d-flex align-items-center">
                    <Rating name="read-only" value={4.5} precision={0.5} readOnly size="small" />
                    <span className="text-light cursor"> ১টি রিভিউ</span>
                  </div>
                </li>
              </ul>

              {/* Price Info */}
              <div className="d-flex info mb-3">
                <span className="oldPrice">৳ ১৫০.০০</span>
                <span className="netPrice text-danger ms-2">৳ ১৩০.০০</span>
              </div>

              <span className="badge bg-success">স্টকে আছে</span>
              
              <p className="mt-3">
                রান্নার পর দানা ঝরঝরে থাকে এবং স্বাদে অতুলনীয়। বিরিয়ানি, পোলাও, কাবলি, ফ্রাইড রাইসসহ যেকোনো বিশেষ রান্নার জন্য এটি আদর্শ।
              </p>

              {/* Size / Weight Selector */}
              <div className='productSize d-flex align-items-center'>
                <span>মাপ / ওজন:</span>
                <ul className='list list-inline mb-0 ps-4'>
                  {["৫০গ্রাম", "১০০গ্রাম", "২০০গ্রাম", "৩০০গ্রাম", "৫০০গ্রাম"].map((weight, index) => (
                    <li className='list-inline-item' key={index}>
                      <a 
                        href="#!"
                        className={`tag ${activeSize === index ? 'active' : ''}`}
                        onClick={() => setActiveSize(index)}
                      >
                        {weight}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cart Buttons */}
              <div className="d-flex align-items-center mt-3">
                <QuantityBox />
                <Button className="btn-blue btn-lg btn-big">
                  <BsCart4 /> &nbsp; কার্টে যোগ করুন
                </Button>

                <Tooltip title="ইচ্ছে তালিকায় যুক্ত করুন" placement="top-start">
                  <Button className="btn-blue btn-lg btn-big btn-circle ms-4">
                    <CiHeart /> &nbsp; 
                  </Button>
                </Tooltip>
                <Tooltip title="তুলনা করুন" placement="top-start">
                  <Button className="btn-blue btn-lg btn-big btn-circle ms-2">
                    <IoIosGitCompare /> &nbsp; 
                  </Button>
                </Tooltip>
              </div>

            </div>
          </div>

          {/* ========================================================= */}
          {/* ✅ নতুন সেকশন: বিবরণ / অতিরিক্ত তথ্য / রিভিউ এবং ফর্ম      */}
          {/* ========================================================= */}
          <br />
          <div className="detailsContainer pt-5 pb-5">
            <div className="row">
              <div className="col-md-12">
                
                {/* ট্যাব বাটন */}
                <div className="d-flex align-items-center mb-4 gap-3">
                  <Button 
                    className={`btn-tab ${activeTab === 0 ? 'active' : ''}`} 
                    onClick={() => setActiveTab(0)}
                  >
                    বিবরণ
                  </Button>
                  <Button 
                    className={`btn-tab ${activeTab === 1 ? 'active' : ''}`} 
                    onClick={() => setActiveTab(1)}
                  >
                    অতিরিক্ত তথ্য
                  </Button>
                  <Button 
                    className={`btn-tab ${activeTab === 2 ? 'active' : ''}`} 
                    onClick={() => setActiveTab(2)}
                  >
                    রিভিউ (১)
                  </Button>
                </div>

                {/* ট্যাবের ভিতরের কন্টেন্ট */}
                <div className="tabContent">
                  
                  {/* ১. বিবরণ ট্যাব */}
                  {activeTab === 0 && (
                    <p>
                      আমাদের প্রিমিয়াম বাসমতি চাল প্রাকৃতিকভাবে সুগন্ধযুক্ত এবং সর্বোচ্চ মানের। এই চাল বিশেষ প্রক্রিয়ায় বাছাই করা হয় যাতে প্রতিটি দানা রান্নার পর অক্ষত এবং ঝরঝরে থাকে। এটি গ্লুটেন-মুক্ত এবং কম ফ্যাটযুক্ত হওয়ায় স্বাস্থ্যের জন্যও উপকারী। বিশেষ অতিথি আপ্যায়নে কিংবা উৎসবের দিনে কাচ্চি, বিরিয়ানি বা পোলাও রান্নায় এর জুড়ি নেই।
                    </p>
                  )}
                  
                  {/* ২. অতিরিক্ত তথ্য ট্যাব */}
                  {activeTab === 1 && (
                    <div className="table-responsive">
                       <table className="table table-bordered">
                         <tbody>
                            <tr>
                                <th>ধরন</th>
                                <td>প্রিমিয়াম বাসমতি চাল</td>
                            </tr>
                            <tr>
                                <th>রঙ</th>
                                <td>সাদা / হালকা ক্রিম</td>
                            </tr>
                            <tr>
                                <th>উৎপাদনস্থল</th>
                                <td>দিনাজপুর, বাংলাদেশ</td>
                            </tr>
                            <tr>
                                <th>সংরক্ষণ পদ্ধতি</th>
                                <td>শুকনো এবং ঠান্ডা স্থানে রাখুন</td>
                            </tr>
                            <tr>
                                <th>মেয়াদ</th>
                                <td>প্যাকেজিং থেকে ১২ মাস পর্যন্ত</td>
                            </tr>
                         </tbody>
                       </table>
                    </div>
                  )}

                  {/* ৩. রিভিউ ট্যাব (ফর্ম সহ) */}
                  {activeTab === 2 && (
                    <div className="row">
                        {/* পুরোনো রিভিউ */}
                        <div className="col-md-8">
                            <h3>ক্রেতাদের মতামত</h3>
                            <div className="card border-0 shadow-sm p-3 mb-4 mt-3 bg-white rounded">
                                <div className="d-flex align-items-center">
                                    <div className="user-img me-3">
                                        <div className="rounded-circle bg-primary d-flex justify-content-center align-items-center text-white" style={{width: '40px', height: '40px', fontSize: '18px'}}>R</div>
                                    </div>
                                    <div>
                                        <h5 className="mb-0">রহিম উদ্দিন</h5>
                                        <Rating value={5} readOnly size="small" />
                                    </div>
                                </div>
                                <p className="mt-2 text-muted">খুবই ভালো মানের চাল, রান্না খুব সুন্দর হয়েছে। প্যাকেজিং ও ভালো ছিল।</p>
                            </div>
                        </div>

                        {/* রিভিউ লেখার ফর্ম */}
                        <div className="col-md-12 mt-4">
                            <div className="review-form bg-light p-4 rounded border">
                                <h4 className="mb-3">আপনার অভিজ্ঞতা শেয়ার করুন</h4>
                                
                                <div className="mb-3">
                                    <label className="form-label">আপনার রেটিং দিন:</label><br/>
                                    <Rating 
                                        name="simple-controlled"
                                        value={ratingValue}
                                        onChange={(event, newValue) => {
                                            setRatingValue(newValue);
                                        }}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">মতামত লিখুন:</label>
                                    <textarea 
                                        className="form-control" 
                                        rows="4" 
                                        placeholder="পণ্যের মান কেমন ছিল? বিস্তারিত লিখুন..."
                                        value={reviewText}
                                        onChange={(e) => setReviewText(e.target.value)}
                                        style={{background: '#fff'}}
                                    ></textarea>
                                </div>

                                <Button 
                                    className="btn-blue btn-lg btn-big" 
                                    onClick={handleSubmitReview}
                                    style={{padding: '10px 30px'}}
                                >
                                    রিভিউ জমা দিন
                                </Button>
                            </div>
                        </div>

                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
          {/* ========================================================= */}


          <br/>

          <RelatedProducts title="অনুরূপ পণ্য" />
<RelatedProducts title="সাম্প্রতিক দেখা পণ্য" />


        </div>
      </section>
    </>
  );
}

export default ProductDetails;