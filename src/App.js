import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/index";
import Listing from "./Pages/Listing";
import Header from "./Components/Header";
import React, { createContext, useState, useEffect } from "react";  
import axios from "axios";   
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "./Components/Footer";



const MyContext = createContext();

function App() {
  const [countryList, setCountryList] = useState([]);

  useEffect(() => {
    getCountry("https://bdapi.vercel.app/api/v.1/division");
  }, []);

  const getCountry = async (url) => {
    try {
      const res = await axios.get(url); // ✅ Correct async/await syntax
      setCountryList(res.data.data);
      console.log(res.data.data);
    } catch (error) {
      console.error("Error fetching country list:", error);
    }
  };

  const values = {
    countryList 
  };

  return (
    <BrowserRouter>
      <MyContext.Provider value={values}>
        <Header />
        <Routes>
          <Route path="/" exact={true} element={<Home />} />
           <Route path="/cat/:id" exact={true} element={<Listing />} /> {/* exact={true} not needed in react-router v6 */}
        </Routes>
        <Footer />
      </MyContext.Provider>
    </BrowserRouter>
  );
}

export default App;
export { MyContext };
