import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

const sections = [
  {
    title: "Our Mission",
    text: "Our mission is to empower individuals to rediscover their strength, build lasting confidence, and embrace a lifestyle centered on health, discipline, and purpose.",
  },
  {
    title: "Our Vision",
    text: "Our vision is to inspire a global community where fitness becomes a daily habit and a source of confidence, growth, and long-term well-being.",
  },
  {
    title: "Our Community",
    text: "We are building a supportive community where individuals motivate each other, stay accountable, and grow stronger together every day.",
  },
];

const Section = ({ title, text, reverse }) => {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isInView, text]);

  return (
    <div
      ref={ref}
      className="mt-10 grid grid-cols-1 lg:grid-cols-2 items-start gap-y-4 lg:gap-x-20"
    >
      {/* Title */}
      <h2
        className={`uppercase font-body text-[22px] md:text-[30px] text-gray-200 ${
          reverse ? "order-1 lg:order-2 text-left lg:text-right" : ""
        }`}
      >
        {title}
      </h2>

      {/* Text */}
      <p
        className={`text-[16px] lg:text-[17px] xl:text-[18px] leading-8 max-w-[600px] ${
          reverse ? "order-2 lg:order-1" : ""
        }`}
      >
        {text.slice(0, index)}
        {index < text.length && <span className="ml-1 animate-pulse">|</span>}
      </p>
    </div>
  );
};

const HeroAbout = () => {
  return (
    <section className="pt-40 pb-5">
      <div className="relative px-4 md:px-6 max-w-[85rem] mx-auto">
        <h2 className="font-heading text-[60px] md:text-[70px] lg:text-[90px] text-gray-100">
          About Us
        </h2>

        <div className="border-t mt-12 border-gray-100/30"></div>

        {sections.map((sec, i) => (
          <React.Fragment key={i}>
            <Section
              title={sec.title}
              text={sec.text}
              reverse={i % 2 !== 0} // alternate layout
            />
            <div className="border-t mt-12 border-gray-100/30"></div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default HeroAbout;
