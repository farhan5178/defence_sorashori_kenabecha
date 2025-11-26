import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox'
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import  { useState } from 'react';
import { Link } from 'react-router-dom';


const Sidebar = () => {

    const [value, setValue] = useState([100, 60000]);
    const [value2, setValue2] = useState(0);
    return (
        <>

        <div className="sidebar">
         

          
            <div className="filterBox">
                <h6>পণ্যের শ্রেণীবিভাগ</h6>
                <div className='scroll'>
                    <ul>
                        <li><FormControlLabel className="w100" control={<Checkbox />} label="চাল" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="ডাল" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="তেল" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="মসলা" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="চিনি" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="নুডলস" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="বিস্কুট" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="চা" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="দুধ" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="সাবান" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="শ্যাম্পু" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="ডিটারজেন্ট" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="ডিম" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="আটা" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="ময়দা" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="সুজি" /></li>
<li><FormControlLabel className="w100" control={<Checkbox />} label="চিড়া" /></li>

                    </ul>
                </div>

            </div>
         <div className="filterBox">
                <h6>দাম অনুযায়ী বাছাই</h6>
                <RangeSlider 
  value={value} 
  onInput={setValue} 
  min={100} 
  max={60000} 
  step={5} 
/>

<div className="d-flex pt-2 pb-2 priceRange">
  <span>
    শুরু: <strong className="text-dark">৳ {value[0].toLocaleString("bn-BD")}</strong>
  </span>

  <span className="ml-auto">
    শেষ: <strong className="text-dark">৳ {value[1].toLocaleString("bn-BD")}</strong>
  </span>
</div>

                <div className='scroll'></div>
            </div>
             <div className="filterBox">
                <h6>পণ্যের অবস্থা</h6>
                <div className='scroll'>
                    <ul>
                      <li><FormControlLabel className="w100" control={<Checkbox />} label="স্টকে আছে" /></li>
                      <li><FormControlLabel className="w100" control={<Checkbox />} label="সেল এ আছে" /></li>


                    </ul>
                </div>

            </div>

            <div className="filterBox">
  <h6>ব্র্যান্ড</h6>
  <div className='scroll'>
    <ul>
      <li><FormControlLabel className="w100" control={<Checkbox />} label="প্রাণ" /></li>
      <li><FormControlLabel className="w100" control={<Checkbox />} label="পিউরিয়া" /></li>      <li><FormControlLabel className="w100" control={<Checkbox />} label="ম্যাগি" /></li>
      <li><FormControlLabel className="w100" control={<Checkbox />} label="নেসলে" /></li>
      <li><FormControlLabel className="w100" control={<Checkbox />} label="লাকস" /></li>

    </ul>
  </div>
</div>


<Link to="#">
  <img 
    src="https://d2t8nl1y0ie1km.cloudfront.net/images/thumbs/678e33510153acdceab2524e_Frozen%20Food_400.jpeg" 
   className='w-100'
  />
</Link>

        </div>
        
        </>
    )
}
export default Sidebar;