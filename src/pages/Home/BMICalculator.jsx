import React from "react";
import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    const bmiValue = (weight / height ** 2).toFixed(1);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
      setColor("text-yellow-500");
    } else if (bmiValue < 25) {
      setStatus("Normal");
      setColor("text-green-600");
    } else if (bmiValue < 30) {
      setStatus("Overweight");
      setColor("text-orange-500");
    } else {
      setStatus("Obese");
      setColor("text-red-600");
    }
  };

  return (
    <section className="py-8 my-8 overflow-x-hidden">
      <div className="px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto">
        <h2 className="uppercase font-heading text-right text-[60px] md:text-[70px] lg:text-[90px] text-gray-400">
          Bmi
        </h2>
        <p className="text-[16px] lg:text-[17px] xl:text-[18px] leading-8 md:text-center mt-4 ">
          Enter your height(m) and weight(kg) to calculate your Body Mass Index
        </p>

        {/* ------------- input fields & btn --------------- */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center items-center mt-8 ">
          {/* -------- input ---------- */}
          <input
            type="number"
            placeholder="Height (m)"
            value={height}
            className="w-full rounded-lg border border-red-700 px-4 py-3 focus:outline-none text-black
                  focus:ring-1 focus:ring-[#E10600] "
            onChange={(e) => setHeight(e.target.value)}
          />
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            className="w-full rounded-lg border border-red-700 px-4 py-3 focus:outline-none text-black
                  focus:ring-1 focus:ring-[#E10600]"
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        {/* ---------- result btn ---------------- */}

        <div className="text-center mt-5" onClick={calculateBMI}>
          <button className="px-6 py-3 font-semibold uppercase text-[18px] md:text-[20px] bg-[#E10600]">
            Result
          </button>
        </div>

        {/* -----------animation result -------------- */}

        <AnimatePresence>
          {bmi && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 text-center"
            >
              <p className="text-lg font-semibold">
                Your BMI:
                <span className={`ml-2 text-2xl font-bold ${color}`}>
                  {bmi}
                </span>
              </p>

              <p className={`mt-1 font-medium ${color}`}>Status: {status}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BMICalculator;
