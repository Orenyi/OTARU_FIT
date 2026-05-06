import React from "react";
import gym_instructor_1 from "../../../images/gym_instructor_1.jpeg";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

const TrainersCard = () => {
  return (
    <div className="w-[300px] h-[420px] perspective overflow-hidden">
      <div className="relative w-full h-full preserve-3d transition-transform duration-1000 hover:my-rotate-y-180 will-change-transform">
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden">
          <img
            src={gym_instructor_1}
            alt="instructor 1"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Back */}
        <div
          className="absolute w-full h-full backface-hidden my-rotate-y-180 
  bg-gradient-to-br from-gray-900 via-black to-gray-800 
  text-white flex flex-col justify-between p-4 sm:p-5 md:p-6 rounded-xl"
        >
          {/* Top */}
          <div className="bg-transparent">
            <h3 className="text-lg sm:text-xl font-bold tracking-wide bg-transparent">
              Alex Morgan
            </h3>
            <p className="text-sm text-gray-400 mt-1 bg-transparent">
              Strength & Conditioning Coach
            </p>
          </div>

          {/* Middle */}
          <div className="my-3 sm:my-4 bg-transparent">
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed bg-transparent">
              Certified trainer with 6+ years experience helping clients build
              strength, lose fat, and stay consistent.
            </p>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between bg-transparent">
            {/* Social Icons */}
            <div className="flex gap-3 bg-transparent">
              <span className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition">
                <i className="fab fa-instagram text-sm bg-transparent">
                  <FaInstagram className="bg-transparent" />
                </i>
              </span>
              <span className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition">
                <i className="fab fa-twitter text-sm bg-transparent">
                  <FaTwitter className="bg-transparent" />
                </i>
              </span>
              <span className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full hover:bg-white/20 transition">
                <i className="fab fa-facebook text-sm bg-transparent">
                  <FaFacebook className="bg-transparent" />
                </i>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainersCard;
