import { useState } from "react";
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import Button from "@mui/material/Button";

const QuantityBox = () => {

  const [inputValue, setInputValue] = useState(1);

  // English → Bangla
  const toBangla = (num) => {
    return num.toString().replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
  };

  // Bangla → English
  const toEnglish = (num) => {
    return num.toString().replace(/[০-৯]/g, (d) => "0123456789"["০১২৩৪৫৬৭৮৯".indexOf(d)]);
  };

  const minus = () => {
    if (inputValue > 1) {
      setInputValue(inputValue - 1);
    }
  };

  const plus = () => {
    setInputValue(inputValue + 1);
  };

  // User typing anything
  const handleChange = (e) => {
    let val = e.target.value;

    // Convert Bangla → English
    val = toEnglish(val);

    // Only numbers allowed
    if (/^\d*$/.test(val)) {
      setInputValue(val === "" ? "" : parseInt(val));
    }
  };

  return (
    <div className="quantityDrop me-3 d-flex align-items-center">
      <Button onClick={minus}>
        <FaMinus />
      </Button>

      <input
        type="text"
        value={inputValue === "" ? "" : toBangla(inputValue)}
        onChange={handleChange}
      />

      <Button onClick={plus}>
        <FaPlus />
      </Button>
    </div>
  );
};

export default QuantityBox;
