import React from "react";
import hero_video from "../../images/hero_video.webm";
import Button from "../../Button.jsx";

const Hero = () => {
  return (
    <section className="">
      <div className="relative h-screen w-full overflow-hidden">
        {/* ----------- bakground vide0 ------------ */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={hero_video} />
        </video>

        <div className="absolute inset-0 bg-black/75"></div>

        {/* Content */}
        <div
          className="mt-10 md:mt-16 px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto text-center relative z-10 bg-transparent 
                        flex flex-col h-full items-center justify-center"
        >
          <h1
            className="text-[50px] md:text-[60px] lg:text-[80px] leading-tight xl:text-[100px] font-heading 
                        font-black bg-transparent  tracking-wider text-white"
          >
            Stronger{" "}
            <span className="text-transparent bg-transparent  stroke-text">
              Body
            </span>
            . Sharper{" "}
            <span className="text-transparent bg-transparent  stroke-text">
              Mind
            </span>
            .
          </h1>
          <p
            className="mt-5 lg text-[18px] md:text-[25px] lg:text-[30px] xl:text-[35px] bg-transparent w-full md:w-[600px]
                         lg:w-[800px] xl:w-[1000px]"
          >
            OTARUFIT is a fitness community built to help you train harder, move
            better, and live healthier.
          </p>

          <div className="mt-8">
            <Button text="Join Us" to="/join" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
