import React from "react";
import { NavLink } from "react-router-dom";

const QuickLinks = () => {
  return (
    <div className="bg-transparent flex flex-col gap-9 ">
      <h4 className="tracking-wide bg-transparent font-heading lg:max-w-sm text-white font-semiboldbold text-[24px] uppercase">
        Quick Links
      </h4>
      <div className="w-24 h-[2px] -mt-8 bg-gradient-to-r from-[#E10600] to-[#22272e]" />
      <div className="bg-transparent flex flex-col gap-y-4 text-[14px] lg:pt-2 xl:pt-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${isActive ? "text-[#E10600]" : "text-white"} bg-transparent `
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `${isActive ? "text-[#E10600]" : "text-white"} bg-transparent `
          }
        >
          About
        </NavLink>

        <NavLink
          to="/classes"
          className={({ isActive }) =>
            `${isActive ? "text-[#E10600]" : "text-white"} bg-transparent `
          }
        >
          Classes
        </NavLink>

        <NavLink
          to="/blog"
          className={({ isActive }) =>
            `${isActive ? "text-[#E10600]" : "text-white"} bg-transparent `
          }
        >
          Blog
        </NavLink>

        <NavLink
          to="/join"
          className={({ isActive }) =>
            `${isActive ? "text-[#E10600]" : "text-white"} bg-transparent `
          }
        >
          Join Now
        </NavLink>
      </div>
    </div>
  );
};

export default QuickLinks;
