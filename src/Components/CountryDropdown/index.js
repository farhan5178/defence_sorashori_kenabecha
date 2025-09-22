import React, { useContext, useEffect, useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import { IoIosSearch } from "react-icons/io";
import { IoCloseOutline } from "react-icons/io5";
import Slide from "@mui/material/Slide";
import { MyContext } from "../../App";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const CountryDropdown = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState(null);
  const [countryList, setCountryList] = useState([]);
  const context = useContext(MyContext);

  useEffect(() => {
    if (context?.countryList) {
      setCountryList(context.countryList);
    }
  }, [context?.countryList]);

  const selectCountry = (index) => {
    setSelectedTab(index);
    setIsOpenModal(false);
  };

  const filterList = (e) => {
    const keyword = e.target.value.toLowerCase();
    const list = context.countryList.filter((item) =>
      item.bn_name.toLowerCase().includes(keyword)
    );
    setCountryList(list);
  };

  return (
    <>
      <Button className="countryDrop" onClick={() => setIsOpenModal(true)}>
        <div className="info d-flex flex-column">
          <span className="lebel">আপনার এলাকা নির্বাচন করুন</span>
          <span className="name">
            {selectedTab !== null && countryList[selectedTab]
              ? countryList[selectedTab].bn_name.substr(0, 20) + "..." // ✅ সংক্ষিপ্ত নাম
              : "ঢাকা"}
          </span>
        </div>
        <span className="ms-auto">
          <FaAngleDown />
        </span>
      </Button>

      <Dialog
        open={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        className="locationModal"
        TransitionComponent={Transition}
      >
        <h4 className="mb-0">আপনার এলাকা বেছে নিন</h4>
        <p>আপনার এলাকা নির্ধারণ করে নিকটস্থ ডিলার দেখুন</p>
        <Button className="close_" onClick={() => setIsOpenModal(false)}>
          <IoCloseOutline />
        </Button>

        <div className="headerSearch w-100">
          <input
            type="text"
            placeholder="আপনার এলাকা খুঁজুন...."
            onChange={filterList}
          />
          <Button>
            <IoIosSearch />
          </Button>
        </div>

        <ul className="countryList mt-3">
          {countryList.map((item, index) => (
            <li key={index}>
              <Button
                onClick={() => selectCountry(index)}
                className={`${selectedTab === index ? "active" : ""}`}
              >
                {item.bn_name} {/* ✅ এখানে পুরো নাম দেখাবে */}
              </Button>
            </li>
          ))}
        </ul>
      </Dialog>
    </>
  );
};

export default CountryDropdown;
