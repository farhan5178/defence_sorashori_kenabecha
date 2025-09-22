import Logo from "../../assets/images/logo.png"; 
import { Link } from "react-router-dom";
import Button from '@mui/material/Button';
import CountryDropdown from "../CountryDropdown";

import { FaUserTie } from "react-icons/fa6";
import { CiShoppingCart } from "react-icons/ci";
import SearchBox from "./SearchBox";
import Navigation from "./Navigation";
import { useContext } from "react";
import { MyContext } from "../../App";

const Header = () => {

  const context =useContext(MyContext);

  return (
    <>
      <div className="headerWrapper">
        {/* Top Strip */}
        <div className="top-strip bg-blue">
          <div className="container">
            <p className="mb-0 mt-0 text-center">
              ডিল একদম ক্লিয়ার নাই কোনো হিডেন ফেয়ার
            </p>
          </div>
        </div>

        {/* Main Header */}
        <header className="header">
          <div className="container">
            <div className="row align-items-center">
              
              {/* Logo */}
              <div className="logoWrapper col-sm-2">
                <Link to="/">
                  <img src={Logo} alt="logo" />
                </Link>
              </div>

              {/* Search + Right Icons */}
              <div className="d-flex align-items-center col-sm-10 part2">
                
                {/* Country Dropdown */}

                {
                  context.countryList.length!== 0 && <CountryDropdown />
                }

                {/* Search Box */}
                <SearchBox />


                {/* Right Section */}
                <div className="part3 d-flex align-items-center ms-auto">
                  
                  {/* User Icon */}
                  <Button className="circle ms-3">
                    <FaUserTie />
                  </Button>

                  {/* Cart */}
                  <div className="cartTab d-flex align-items-center ms-3 position-relative">
                    <span className="price">৳১০০</span>
                    <Button className="circle ms-2">
                      <CiShoppingCart />
                    </Button>
                    <span className="count d-flex align-items-center justify-content-center">
                      1
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </header>
        <Navigation/>
      </div>
    </>
  );
};

export default Header;

