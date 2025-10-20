    import { IoIosMenu } from "react-icons/io";
    import { TfiAngleDown } from "react-icons/tfi";
    import { Link } from "react-router-dom";
    import { IoHomeOutline } from "react-icons/io5";
    import { FaBowlRice } from "react-icons/fa6";
    import { PiGrains } from "react-icons/pi";
    import { FaOilCan } from "react-icons/fa";
    import { GiCoolSpices } from "react-icons/gi";
    import React, { useState } from "react";
    import { FaAngleRight } from "react-icons/fa";










    import Button from '@mui/material/Button';
    const Navigation = () => {
    const [isOpenSidebarVal, setisOpenSidebarVal] = useState(false);

        return (
            <nav>
                <div className="container">
                    <div className="row">
                        <div className="col-sm-2 navPart1">
                        <div className="catWrapper">
                            <Button className="allCartTab align-items-center" onClick={() => setisOpenSidebarVal(!isOpenSidebarVal)}>
                                <span className="icon1 me-2"> <TfiAngleDown /></span>
                                <span className="text">  সব ক্যাটাগরি একসাথে</span>
                                <span className="icon2 ms-2"> <IoIosMenu /></span>
                            </Button>
                                                <div className={`sidebarNav ${isOpenSidebarVal === true ? 'open' : ''}`}>
                                
                                        <ul>
                                            <li> <Button><IoHomeOutline />&nbsp;হোমপেজ</Button></li>
                                            <li >
                                                 <Button><FaBowlRice />&nbsp;চাল ও আটা <FaAngleRight className="ms-auto" /></Button>
                                            <div className="submenu">

                                                 <Link to="/rice/miniket"><Button>মিনিকেট চাল</Button></Link>
                                        <Link to="/rice/nazirshail"><Button>নাজিরশাইল চাল</Button></Link>
                                        <Link to="/rice/kalojira"><Button>কালোজিরা চাল</Button></Link>
                                        <Link to="/rice/basmati"><Button>বাসমতি চাল</Button></Link>
                                        <Link to="/rice/polao"><Button>পোলাও চাল</Button></Link>
                                        <Link to="/rice/atap"><Button>আতপ চাল</Button></Link>
                                        <Link to="/rice/siddo"><Button>সিদ্ধ চাল</Button></Link>
                                        <Link to="/flour/atta"><Button>গমের আটা</Button></Link>
                                        <Link to="/flour/maida"><Button>ময়দা</Button></Link>
                                        <Link to="/flour/sooji"><Button>সুজি</Button></Link>
                                        <Link to="/flour/semai"><Button>সেমাই</Button></Link>
                                        <Link to="/flour/cornflour"><Button>কর্নফ্লাওয়ার</Button></Link>
                                        <Link to="/flour/chira"><Button>চিঁড়া</Button></Link>

                                            </div>
                                            </li>
                                            <li> <Button><PiGrains />&nbsp;ডাল ও শস্য <FaAngleRight className="ms-auto"/></Button>

                                             <div className="submenu">

                                                <Link to="/lentils/masoor"><Button>মসুর ডাল</Button></Link>
                                        <Link to="/lentils/moong"><Button>মুগ ডাল</Button></Link>
                                        <Link to="/lentils/chickpea"><Button>ছোলা ডাল</Button></Link>
                                        <Link to="/lentils/urad"><Button>উড়াদ ডাল</Button></Link>
                                        <Link to="/lentils/kidney-beans"><Button>রাজমা</Button></Link>
                                        <Link to="/lentils/peas"><Button>মটর ডাল</Button></Link>
                                        <Link to="/lentils/others"><Button>অন্যান্য ডাল</Button></Link>

                                            </div>
                                            
                                            </li>
                                            <li> <Button><FaOilCan />&nbsp;তেল ও ঘি <FaAngleRight  className="ms-auto"/></Button>
                                             <div className="submenu">

                                                 <Link to="/oil/soybean"><Button>সয়াবিন তেল</Button></Link>
                                        <Link to="/oil/vegetable"><Button>ভেজিটেবল তেল</Button></Link>
                                        <Link to="/oil/mustard"><Button>সরিষার তেল</Button></Link>
                                        <Link to="/oil/coconut"><Button>নারকেল তেল</Button></Link>
                                        <Link to="/ghee/regular"><Button>সাধারণ ঘি</Button></Link>
                                        <Link to="/ghee/butter"><Button>মাখনের ঘি</Button></Link>

                                            </div>
                                            </li>     
                                            <li> <Button><GiCoolSpices />&nbsp;মশলা  <FaAngleRight className="ms-auto" /></Button>
                                             <div className="submenu">

                                                 <Link to="/spices/turmeric"><Button>হলুদ গুঁড়ো</Button></Link>
                                        <Link to="/spices/chili"><Button>লঙ্কা গুঁড়ো</Button></Link>
                                        <Link to="/spices/cumin"><Button>জিরা</Button></Link>
                                        <Link to="/spices/coriander"><Button>ধনে</Button></Link>
                                        <Link to="/spices/garam"><Button>গরম মশলা</Button></Link>
                                        <Link to="/spices/others"><Button>অন্যান্য মশলা</Button></Link>

                                            </div>
                                            </li>
                                            <li> <Button>বিস্কুট  <FaAngleRight className="ms-auto"/></Button>
                                             <div className="submenu">

                                                 <Link to="/snacks/biscuits"><Button>বিস্কুট</Button></Link>
                                        <Link to="/snacks/chips"><Button>চিপস</Button></Link>
                                        <Link to="/snacks/cake"><Button>কেক</Button></Link>
                                        <Link to="/snacks/chocolate"><Button>চকলেট</Button></Link>
                                        <Link to="/snacks/cookies"><Button>কুকিজ</Button></Link>
                                        <Link to="/snacks/namkeen"><Button>নামকিন</Button></Link>
                                            </div>
                                            </li>
                                            <li> <Button>কফি ও পানীয়  <FaAngleRight  className="ms-auto"/></Button>
                                             <div className="submenu">

                                                 <Link to="/drinks/tea"><Button>চা</Button></Link>
                                        <Link to="/drinks/coffee"><Button>কফি</Button></Link>
                                        <Link to="/drinks/soft-drinks"><Button>সফট ড্রিঙ্কস</Button></Link>
                                        <Link to="/drinks/juice"><Button>জুস</Button></Link>
                                        <Link to="/drinks/mineral-water"><Button>মিনারেল ওয়াটার</Button></Link>
                                        <Link to="/drinks/energy-drinks"><Button>এনার্জি ড্রিঙ্ক</Button></Link>

                                            </div>
                                            </li>
                                            <li> <Button>Contact Us</Button></li>
                                        </ul>
                                        

                            </div>

                        </div>
                        </div>
                        <div className="col-sm-10 navPart2 d-flex align-items-center">
                            <ul className="list list-inline ms-auto">
                                <li className="list-inline-item">
                                    <Link to="/">
                                        <Button><IoHomeOutline />&nbsp;হোমপেজ</Button>
                                    </Link>

                                </li>

                                <li className="list-inline-item">
                                    <Link to="/rice-flour">
                                        <Button><FaBowlRice />&nbsp;চাল ও আটা</Button>
                                    </Link>
                                    <div className="subMenu shadow">
                                        <Link to="/rice/miniket"><Button>মিনিকেট চাল</Button></Link>
                                        <Link to="/rice/nazirshail"><Button>নাজিরশাইল চাল</Button></Link>
                                        <Link to="/rice/kalojira"><Button>কালোজিরা চাল</Button></Link>
                                        <Link to="/rice/basmati"><Button>বাসমতি চাল</Button></Link>
                                        <Link to="/rice/polao"><Button>পোলাও চাল</Button></Link>
                                        <Link to="/rice/atap"><Button>আতপ চাল</Button></Link>
                                        <Link to="/rice/siddo"><Button>সিদ্ধ চাল</Button></Link>
                                        <Link to="/flour/atta"><Button>গমের আটা</Button></Link>
                                        <Link to="/flour/maida"><Button>ময়দা</Button></Link>
                                        <Link to="/flour/sooji"><Button>সুজি</Button></Link>
                                        <Link to="/flour/semai"><Button>সেমাই</Button></Link>
                                        <Link to="/flour/cornflour"><Button>কর্নফ্লাওয়ার</Button></Link>
                                        <Link to="/flour/chira"><Button>চিঁড়া</Button></Link>
                                    </div>
                                </li>


                                <li className="list-inline-item">
                                    <Link to="/lentils-grains">
                                        <Button><PiGrains />&nbsp;ডাল ও শস্য</Button>
                                    </Link>
                                    <div className="subMenu shadow">
                                        <Link to="/lentils/masoor"><Button>মসুর ডাল</Button></Link>
                                        <Link to="/lentils/moong"><Button>মুগ ডাল</Button></Link>
                                        <Link to="/lentils/chickpea"><Button>ছোলা ডাল</Button></Link>
                                        <Link to="/lentils/urad"><Button>উড়াদ ডাল</Button></Link>
                                        <Link to="/lentils/kidney-beans"><Button>রাজমা</Button></Link>
                                        <Link to="/lentils/peas"><Button>মটর ডাল</Button></Link>
                                        <Link to="/lentils/others"><Button>অন্যান্য ডাল</Button></Link>
                                    </div>

                                </li>

                                <li className="list-inline-item">
                                    <Link to="/oil-ghee">
                                        <Button><FaOilCan />&nbsp;তেল ও ঘি</Button>
                                    </Link>
                                    <div className="subMenu shadow">
                                        <Link to="/oil/soybean"><Button>সয়াবিন তেল</Button></Link>
                                        <Link to="/oil/vegetable"><Button>ভেজিটেবল তেল</Button></Link>
                                        <Link to="/oil/mustard"><Button>সরিষার তেল</Button></Link>
                                        <Link to="/oil/coconut"><Button>নারকেল তেল</Button></Link>
                                        <Link to="/ghee/regular"><Button>সাধারণ ঘি</Button></Link>
                                        <Link to="/ghee/butter"><Button>মাখনের ঘি</Button></Link>
                                    </div>

                                </li>

                                <li className="list-inline-item">
                                    <Link to="/spices-pickle">
                                        <Button><GiCoolSpices />&nbsp;মশলা</Button>
                                    </Link>
                                    <div className="subMenu shadow">
                                        <Link to="/spices/turmeric"><Button>হলুদ গুঁড়ো</Button></Link>
                                        <Link to="/spices/chili"><Button>লঙ্কা গুঁড়ো</Button></Link>
                                        <Link to="/spices/cumin"><Button>জিরা</Button></Link>
                                        <Link to="/spices/coriander"><Button>ধনে</Button></Link>
                                        <Link to="/spices/garam"><Button>গরম মশলা</Button></Link>
                                        <Link to="/spices/others"><Button>অন্যান্য মশলা</Button></Link>
                                    </div>

                                </li>

                                <li className="list-inline-item">
                                    <Link to="/snacks">
                                        <Button>বিস্কুট</Button>
                                    </Link>
                                    <div className="subMenu shadow">
                                        <Link to="/snacks/biscuits"><Button>বিস্কুট</Button></Link>
                                        <Link to="/snacks/chips"><Button>চিপস</Button></Link>
                                        <Link to="/snacks/cake"><Button>কেক</Button></Link>
                                        <Link to="/snacks/chocolate"><Button>চকলেট</Button></Link>
                                        <Link to="/snacks/cookies"><Button>কুকিজ</Button></Link>
                                        <Link to="/snacks/namkeen"><Button>নামকিন</Button></Link>
                                    </div>

                                </li>

                                <li className="list-inline-item">
                                    <Link to="/tea-coffee-drinks">
                                        <Button>কফি ও পানীয়</Button>
                                    </Link>
                                    <div className="subMenu shadow">
                                        <Link to="/drinks/tea"><Button>চা</Button></Link>
                                        <Link to="/drinks/coffee"><Button>কফি</Button></Link>
                                        <Link to="/drinks/soft-drinks"><Button>সফট ড্রিঙ্কস</Button></Link>
                                        <Link to="/drinks/juice"><Button>জুস</Button></Link>
                                        <Link to="/drinks/mineral-water"><Button>মিনারেল ওয়াটার</Button></Link>
                                        <Link to="/drinks/energy-drinks"><Button>এনার্জি ড্রিঙ্ক</Button></Link>
                                    </div>

                                </li>

                                <li className="list-inline-item">
                                    <Link to="/milk-dairy">
                                        <Button>Contact Us</Button>
                                    </Link>
                                </li>



                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        )

    }
    export default Navigation;