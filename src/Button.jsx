import React from "react";
import { useNavigate } from "react-router-dom";

const button = ({ text, to }) => {
  const navigate = useNavigate();

  return (
    <button
      className="
      px-6 py-3 font-semibold uppercase text-[18px] md:text-[20px]
      bg-[#E10600]
      transition-all duration-300
      hover:scale-105
      hover:bg-transparent hover:border 
    "
      onClick={() => navigate(to)}
    >
      {text}
    </button>
  );
};

export default button;
