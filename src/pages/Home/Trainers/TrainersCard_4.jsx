import React from "react";
import gym_instructor_4 from "../../../images/gym_instructor_4.jpg";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

const TrainersCard = ({ className = "" }) => {
  return (
    <div
      className={`w-[300px] h-[420px] perspective overflow-hidden bg-transparent ${className}`}
    >
      <div className="relative w-full h-full preserve-3d transition-transform duration-1000 hover:my-rotate-y-180 will-change-transform bg-transparent">
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-transparent">
          <img
            src={gym_instructor_4}
            alt="instructor 4"
            className="w-full h-full object-cover rounded-xl bg-transparent"
          />
        </div>

        {/* Back */}
        <div
          className="absolute w-full h-full backface-hidden my-rotate-y-180 
          bg-gradient-to-br from-gray-900 via-black to-gray-800 
          text-white flex flex-col justify-between p-4 sm:p-5 md:p-6 rounded-xl bg-transparent"
        >
          {/* Top */}
          <div className="bg-transparent">
            <h3 className="text-lg sm:text-xl font-bold tracking-wide bg-transparent">
              Natasha Ivan
            </h3>
            <p className="text-sm text-gray-400 mt-1 bg-transparent">
              Cardio & Fat Burn
            </p>
          </div>

          {/* Middle */}
          <div className="my-3 sm:my-4 bg-transparent">
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed bg-transparent">
              Focused on building strength, improving performance, and helping
              clients achieve peak physical conditioning.
            </p>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between bg-transparent">
            {/* Social Icons */}
            <div className="flex gap-3 bg-transparent">
              <span className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition">
                <FaInstagram size={14} className="bg-transparent" />
              </span>
              <span className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition">
                <FaTwitter size={14} className="bg-transparent" />
              </span>
              <span className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition">
                <FaFacebook size={14} className="bg-transparent" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainersCard;
