import React, { useState } from "react";
import About_Us2 from "../../images/About_Us2.webp";
import Cardio from "../../images/Cardio.webp";
import Yoga_Flow from "../../images/Yoga_Flow.webp";
import Strength_Training from "../../images/Strength_Training.webp";
import HIIT_Training from "../../images/HIIT_Training.webp";
import CrossFit from "../../images/CrossFit.webp";
import Pilates from "../../images/Pilates.webp";
import Boxing from "../../images/Boxing.webp";
import Zumba from "../../images/Zumba.webp";

const classesData = [
  {
    id: 1,
    title: "Body Building",
    desc: "Build muscle strength and improve your physique with expert guidance.",
    img: About_Us2,
  },
  {
    id: 2,
    title: "Cardio & Fat Burn",
    desc: "High-energy workouts designed to burn calories and boost endurance.",
    img: Cardio,
  },
  {
    id: 3,
    title: "Yoga Flow",
    desc: "Enhance flexibility, balance, and inner peace with guided yoga.",
    img: Yoga_Flow,
  },
  {
    id: 4,
    title: "Strength Training",
    desc: "Increase power and stamina with structured strength routines.",
    img: Strength_Training,
  },
  {
    id: 5,
    title: "HIIT Training",
    desc: "Short bursts of intense exercise for maximum fat loss.",
    img: HIIT_Training,
  },
  {
    id: 6,
    title: "CrossFit",
    desc: "Functional movements performed at high intensity.",
    img: CrossFit,
  },
  {
    id: 7,
    title: "Pilates",
    desc: "Core-focused workouts for posture and flexibility.",
    img: Pilates,
  },
  {
    id: 8,
    title: "Boxing",
    desc: "Boost stamina and strength with combat-style training.",
    img: Boxing,
  },
  {
    id: 9,
    title: "Zumba",
    desc: "Dance your way to fitness with fun routines.",
    img: Zumba,
  },
];

const ClassesCard = () => {
  const [visible, setVisible] = useState(6);

  const loadMore = () => {
    setVisible((prev) => prev + 6);
  };

  return (
    <section className="pt-40 mb-24">
      <div className="relative px-4 md:px-6 max-w-[85rem] mx-auto">
        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {classesData.slice(0, visible).map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl h-[380px] cursor-pointer"
            >
              {/* ---------------- image -------------- */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* ------------- DARK GRADIENT OVER IMAGE ------------ */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* FLOATING GLASS CONTENT */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 text-center shadow-xl">
                  <h4 className="font-heading text-white text-[30px] mb-2">
                    {item.title}
                  </h4>

                  <p className="font-body text-gray-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        {visible < classesData.length && (
          <div className="flex justify-center mt-16">
            <button
              onClick={loadMore}
              className="px-6 py-3 font-semibold uppercase text-[18px] md:text-[20px] bg-[#E10600] transition-all duration-300
                            hover:scale-105 hover:bg-transparent hover:border "
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClassesCard;
