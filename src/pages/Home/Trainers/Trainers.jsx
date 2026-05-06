import React from "react";
import Button from "../../../Button.jsx";
import TrainersCard from "./TrainersCard.jsx";
import TrainersCard_2 from "./TrainersCard_2.jsx";
import TrainersCard_3 from "./TrainersCard_3.jsx";
import TrainersCard_4 from "./TrainersCard_4.jsx";
import TrainersCard_5 from "./TrainersCard_5.jsx";
import TrainersCard_6 from "./TrainersCard_6.jsx";

const Trainers = () => {
  return (
    <section className="py-8 my-8 overflow-x-hidden">
      <div className="px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto">
        {/* ----------- header -------  */}
        <div className="flex flex-row-reverse  justify-between items-center">
          <h2 className="uppercase font-heading text-left text-[60px] md:text-[70px] lg:text-[90px] text-gray-400">
            Trainers
          </h2>
          <div className="hidden md:flex">
            <Button text="Join Now" to="/join" />
          </div>
        </div>

        {/* -------------- Trainer body ---------------- */}
        <div className="my-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-10 gap-x-5">
          <TrainersCard />
          <TrainersCard_4 />
          <TrainersCard_6 />
          <TrainersCard_3 />

          {/* Centered on xl */}
          <TrainersCard_5 className="xl:col-start-2" />
          <TrainersCard_2 className="xl:col-start-3" />
        </div>
      </div>
    </section>
  );
};

export default Trainers;
