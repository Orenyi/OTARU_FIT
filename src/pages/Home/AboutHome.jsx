import React from "react";
import About_Us from "../../images/About_Us.jpg";
import Button from "../../Button.jsx";
import { motion } from "framer-motion";

const AboutHome = () => {
  // -------- import framer motion functions ----------

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className=" py-8 overflow-hidden">
      <motion.div
        className="px-4 md:px-6 lg:px-6 xl:px-10 max-w-[85rem] mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0, y: 60 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          },
        }}
      >
        <h2 className="uppercase font-heading text-right text-[60px] md:text-[70px] lg:text-[90px] text-gray-400">
          About us
        </h2>

        <div className="py-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* --------- image ------------ */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src={About_Us}
              alt=""
              className="bg-cover bg-center w-full h-full "
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between gap-6 text-[16px] md:text-[16px] lg:text-[17px] 
                    xl:text-[18px] leading-8"
          >
            <p>
              At OTARUFIT, we believe fitness is personal and every body has its
              own journey toward strength, confidence, and better health. Our
              gym is more than a place to work out—it’s a high-energy training
              environment built to motivate, challenge, and transform you. With
              expert coaching, modern equipment, and results-driven programs, we
              help beginners and athletes alike push their limits safely and
              effectively. What truly defines OTARUFIT is our community: a
              supportive team that trains hard, lifts each other up, and
              celebrates progress together. Join us for a free trial session,
              burn fat, build strength, make real connections, and become the
              strongest version of yourself—one workout at a time.
            </p>
            <div className="">
              <Button text="View More" to="/about" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutHome;
