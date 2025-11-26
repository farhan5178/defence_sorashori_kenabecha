import React from "react";
import { GiBowlOfRice } from "react-icons/gi";
import { CiDeliveryTruck } from "react-icons/ci";
import { CiDiscount1 } from "react-icons/ci";
import { CiDollar } from "react-icons/ci";
import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";









const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="topInfo row">
                    <div className="col d-flex align-items-center">
                        <span><GiBowlOfRice /></span>
                        <span className="ml-2">কম খরচে বেশি সুবিধা</span>

                    </div>
                    <div className="col d-flex align-items-center">
                        <span><CiDeliveryTruck /></span>
                        <span className="ml-2">সারা দেশে বিনামূল্যে ডেলিভারি</span>

                    </div>
                    <div className="col d-flex align-items-center">
                        <span><CiDiscount1 /></span>
                        <span className="ml-2">আজকের স্পেশাল ছাড় মিস করবেন না</span>

                    </div>
                    <div className="col d-flex align-items-center">
                        <span><CiDollar /></span>
                        <span className="ml-2">সেরা পণ্য, সেরা দাম — এক জায়গায়!</span>

                    </div>


                </div>

               <div className="row mt-5 linksWrap">

  {/* চাল, ডাল ও শস্য */}
  <div className="col">
    <h5>🥦 চাল, ডাল ও শস্য</h5>
    <ul>
      <li><Link to="#">মিনিকেট চাল</Link></li>
      <li><Link to="#">নাজিরশাইল চাল</Link></li>
      <li><Link to="#">আতপ চাল</Link></li>
      <li><Link to="#">সিদ্ধ চাল</Link></li>
      <li><Link to="#">বাসমতি চাল</Link></li>
      <li><Link to="#">মসুর ডাল</Link></li>
      <li><Link to="#">মুগ ডাল</Link></li>
      <li><Link to="#">ছোলা ডাল</Link></li>
      <li><Link to="#">চিড়া</Link></li>
        <li><Link to="#">বুট ডাল</Link></li>
    </ul>
  </div>

  {/* আটা ও ময়দা */}
  <div className="col">
    <h5>🌾 আটা ও ময়দা</h5>
    <ul>
      <li><Link to="#">আটা</Link></li>
      <li><Link to="#">ময়দা</Link></li>
      <li><Link to="#">সুজি</Link></li>
      <li><Link to="#">মাল্টিগ্রেইন আটা</Link></li>
      <li><Link to="#">গম আটা</Link></li>
      <li><Link to="#">চাল গুঁড়া</Link></li>
      <li><Link to="#">ব্রাউন আটা</Link></li>
      <li><Link to="#">পাউরুটি আটা</Link></li>
      <li><Link to="#">পিজা বেস ময়দা</Link></li>
    </ul>
  </div>

  {/* তেল ও ঘি */}
  <div className="col">
    <h5>🛢️ তেল ও ঘি</h5>
    <ul>
      <li><Link to="#">সয়াবিন তেল</Link></li>
      <li><Link to="#">সরিষার তেল</Link></li>
      <li><Link to="#">অলিভ অয়েল</Link></li>
      <li><Link to="#">ঘি</Link></li>
      <li><Link to="#">নারকেল তেল</Link></li>
      <li><Link to="#">সূর্যমুখী তেল</Link></li>
      <li><Link to="#">পাম তেল</Link></li>
      <li><Link to="#">ডাবল রিফাইন্ড সয়াবিন</Link></li>
      <li><Link to="#">দেশি ঘি</Link></li>
    </ul>
  </div>

  {/* মশলা */}
  <div className="col">
    <h5> 🌶️ মশলা</h5>
    <ul>
      <li><Link to="#">মরিচ গুঁড়া</Link></li>
      <li><Link to="#">হলুদ গুঁড়া</Link></li>
      <li><Link to="#">জিরা</Link></li>
      <li><Link to="#">ধনে</Link></li>
      <li><Link to="#">গরম মশলা</Link></li>
      <li><Link to="#">লবণ</Link></li>
      <li><Link to="#">চিনি</Link></li>
      <li><Link to="#">আদা গুঁড়া</Link></li>
      <li><Link to="#">রসুন গুঁড়া</Link></li>
    
    </ul>
  </div>

  {/* বিস্কুট ও বেকারি */}
  <div className="col">
    <h5>🍪 বিস্কুট ও বেকারি</h5>
    <ul>
      <li><Link to="#">বিস্কুট</Link></li>
      <li><Link to="#">টোস্ট</Link></li>
      <li><Link to="#">কেক</Link></li>
      <li><Link to="#">বান</Link></li>
      <li><Link to="#">ব্রেড</Link></li>
      <li><Link to="#">ক্রীম বিস্কুট</Link></li>
      <li><Link to="#">ডাইজেস্টিভ বিস্কুট</Link></li>
      <li><Link to="#">চকলেট কুকি</Link></li>
      <li><Link to="#">বাটার কুকি</Link></li>
      
    </ul>
  </div>



                </div>

                <div className="copyright mt-3 pt-3 pb-3 d-flex">
                    <p className="mb-0">© 2024 SoraShori Kenabecha. All rights reserved.</p>
                    <ul className="list list-inline ms-auto mb-0">
                        <li className="list-inline-item"><Link to="#"><FaFacebook /></Link></li>
                        <li className="list-inline-item"><Link to="#"><FaInstagram /></Link></li>
                        <li className="list-inline-item"><Link to="#"><FaTwitter /></Link></li>
                    </ul>

                </div>

            </div>
        </footer>
    )
}
export default Footer;