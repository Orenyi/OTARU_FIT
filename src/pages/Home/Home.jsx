import React from "react";
import Hero from "./Hero";
import AboutHome from "./AboutHome";
import ClassesHome from "./ClassesHome/ClassesHome";
import Counter from "./Counter/Counter";
import BMI from "./BMICalculator";
import Timetable from "./Timetable";
import Trainers from "./Trainers/Trainers";
import Faq from "./Faq";

const Home = () => {
  return (
    <div>
      <Hero />
      <AboutHome />
      <ClassesHome />
      <Counter />
      <BMI />
      <Timetable />
      <Trainers />
      <Faq />
    </div>
  );
};

export default Home;
