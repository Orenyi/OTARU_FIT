import React from "react";
import { useState } from "react";
import { timetable } from "../../assets/timetabledata.js";

const Timetable = () => {
  const [activeDay, setActiveDay] = useState(timetable[0]);

  return (
    <section className="py-8 my-8 overflow-x-hidden">
      <div className="px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto">
        <h2 className="uppercase font-heading text-left text-[60px] md:text-[70px] lg:text-[90px] text-gray-400">
          Timetable
        </h2>

        {/* ------------- day tab ------------------ */}
        <div className="flex flex-wrap gap-4 mb-10">
          {timetable.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveDay(item)}
              className={`px-6 py-3 font-semibold text-[15px] md:text-[18px] lg:text-[20px] transition-all
                             ${
                               activeDay.day === item.day
                                 ? "bg-[#E10600] text-white"
                                 : "  border border-[#E10600]  hover:bg-[#E10600] hover:text-white"
                             }`}
            >
              {item.day.toUpperCase()}
            </button>
          ))}
        </div>

        {/* --------------- timetableday row ------------------ */}

        <div className="space-y-6">
          {activeDay.exercises.map((exercise, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-[#111] to-[#1a1a1a]
                         rounded-xl px-6 py-6
                         flex flex-col md:flex-row
                         md:items-center md:justify-between gap-6"
            >
              {/* ------------------- class Name ---------------------- */}

              <h3
                className=" md:w-[35%] text-white text-[20px] font-semibold uppercase 
                            bg-transparent"
              >
                {exercise.name}
              </h3>

              {/* ------------------- class time ---------------------- */}

              <p
                className="md:w-[30%] text-gray-300 font-medium uppercase text-[16px]
                            bg-transparent"
              >
                {exercise.time}
              </p>

              {/* ---------------------- btn CTA -------------- */}

              <button
                className=" px-6 py-3 font-semibold uppercase text-[15px] md:text-[20px] bg-[#E10600]
                         transition-all duration-300 hover:scale-105 hover:bg-transparent hover:border"
              >
                Join Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timetable;
