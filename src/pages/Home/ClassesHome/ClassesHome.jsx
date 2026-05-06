import React from "react";
import Button from "../../../Button.jsx";
// -------import images --------------
import Women from "../../../images/Women_Only_Training.webp";
import Cardio from "../../../images/Cardio_ Fat_Burn.webp";
import Bodybuilding from "../../../images/Bodybuilding.webp";
import Total_Body from "../../../images/Total_Body_Workout.webp";
import Prenatal from "../../../images/Prenatal.webp";
//  ------- import card fuctions ---------
import ClassCard from "./ClassesHomeCard.jsx";
import { motion } from "framer-motion";

const ClassesHome = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="py-8 overflow-hidden">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto "
      >
        {/* ------------- header --------------------- */}

        <div className="flex  justify-between items-center">
          <h2 className="uppercase font-heading text-left text-[60px] md:text-[70px] lg:text-[90px] text-gray-400">
            Classes
          </h2>
          <div className="hidden md:flex">
            <Button text="All Classes" to="/classes" />
          </div>
        </div>

        {/* --------------- Grid of Images --------------- */}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] mt-8 gap-12 md:gap-6 items-center">
          {/* --------- 1st column -------------- */}
          <div className="flex flex-col gap-8">
            <ClassCard image={Women} title="Women Only Training" />
            <ClassCard image={Cardio} title="Cardio & Fat Burn" />
          </div>

          {/* ----------------- 2nd grid ----------------------- */}
          <div>
            <ClassCard image={Bodybuilding} title="Body Building" />
          </div>

          {/* ----------------- 3rd grid ----------------------- */}

          <div className="flex flex-col gap-8">
            <ClassCard image={Total_Body} title="Total Body Workout" />
            <ClassCard image={Prenatal} title="Cardio & Fat Burn" />
          </div>
        </div>
        <div className="mt-10 flex  md:hidden">
          <Button text="All Classes" to="/classes" />
        </div>
      </motion.div>
    </section>
  );
};

export default ClassesHome;
