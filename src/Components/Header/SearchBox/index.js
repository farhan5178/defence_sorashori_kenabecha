import { IoIosSearch } from "react-icons/io";
import Button from '@mui/material/Button';
const SearchBox = () => {

  return (
    <div className="headerSearch ms-3 me-3 d-flex">
                  <input 
                    type="text" 
                    placeholder="আপনার প্রয়োজনীয় পণ্য খুঁজে নিন...." 
                  />
                  <Button><IoIosSearch /></Button>
                </div>

  )
}
export default SearchBox;