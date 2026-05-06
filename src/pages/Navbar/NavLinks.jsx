import React from "react";
import { NavLink } from "react-router-dom";

const NavLinks = ({ activeRed, closeMenu }) => {
  return (
    <div className="font-heading flex flex-col bg-transparent">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `
                ${isActive ? "text-[#E10600]" : "text-white"}
                transition-transform duration-200 hover:scale-105 active:scale-95 origin-right
                `
        }
        onClick={closeMenu}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          `
                ${isActive ? "text-[#E10600]" : "text-white"}
                transition-transform duration-200 hover:scale-105 active:scale-95 origin-right
                `
        }
        onClick={closeMenu}
      >
        About
      </NavLink>

      <NavLink
        to="/classes"
        className={({ isActive }) =>
          `
                ${isActive ? "text-[#E10600]" : "text-white"}
                transition-transform duration-200 hover:scale-105 active:scale-95 origin-right
                `
        }
        onClick={closeMenu}
      >
        Classes
      </NavLink>

      <NavLink
        to="/blog"
        className={({ isActive }) =>
          `
                ${isActive ? "text-[#E10600]" : "text-white"}
                transition-transform duration-200 hover:scale-105 active:scale-95 origin-right
                `
        }
        onClick={closeMenu}
      >
        Blog
      </NavLink>

      <NavLink
        to="/join"
        className={({ isActive }) =>
          `
                ${isActive ? "text-[#E10600]" : "text-white"}
                transition-transform duration-200 hover:scale-105 active:scale-95 origin-right
                `
        }
        onClick={closeMenu}
      >
        Join Now
      </NavLink>
    </div>
  );
};

export default NavLinks;
