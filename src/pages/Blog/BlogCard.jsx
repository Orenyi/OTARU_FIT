import React from "react";
import Muscle_Fast from "../../images/Muscle_Fast.webp";
import Lose_Belly_Fat from "../../images/Lose_Belly_Fat.webp";
import Full_Body from "../../images/Full_Body.webp";
import Rest_Days from "../../images/Rest_Days.webp";

const BlogCard = () => {
  const blogData = [
    {
      id: 1,
      title: "Top 5 Exercises for Building Muscle Fast",
      img: Muscle_Fast,
    },
    {
      id: 2,
      title: "How to Lose Belly Fat: A Beginner’s Guide",
      img: Lose_Belly_Fat,
    },
    {
      id: 3,
      title: "Full Body Workout Plan for Beginners",
      img: Full_Body,
    },
    {
      id: 4,
      title: "Why Rest Days Are Important for Muscle Growth",
      img: Rest_Days,
    },
  ];

  return (
    <section className="pt-40 pb-20">
      <div className="max-w-[85rem] mx-auto px-4 md:px-6">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {blogData.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer border border-white/20 p-6 lg:p-10 "
            >
              {/* IMAGE */}
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[480px] object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* TITLE */}
              <h3 className="mt-6 text-white text-[28px] md:text-[30px] lg:text-[40px] font-heading leading-snug">
                {item.title}
              </h3>

              {/* BUTTON */}
              <button
                className="mt-4 px-6 py-3 font-semibold uppercase text-[18px] md:text-[20px] bg-[#E10600] transition-all duration-300
                            hover:scale-105 hover:bg-transparent hover:border "
              >
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogCard;
