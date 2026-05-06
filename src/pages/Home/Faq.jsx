import React, { useState } from "react";

const Questions = [
  {
    id: 1,
    title: "How often should I work out?",
    answer:
      "For best results, aim for at least 3–5 workout sessions per week. Consistency is key, and your routine can be adjusted based on your fitness goals.",
  },
  {
    id: 2,
    title: "Do I need a personal trainer?",
    answer:
      "Not necessarily, but a trainer can help you stay accountable, learn proper techniques, and achieve your goals faster and more safely.",
  },
  {
    id: 3,
    title: "Can beginners join your programs?",
    answer:
      "Absolutely. Our programs are designed for all fitness levels, and we provide guidance to help beginners get started confidently.",
  },
  {
    id: 4,
    title: "What should I eat before and after workouts?",
    answer:
      "Before workouts, eat light carbs for energy. After workouts, focus on protein and nutrients to support recovery and muscle growth.",
  },
  {
    id: 5,
    title: "How long does it take to see results?",
    answer:
      "Results vary, but with consistency, most people start noticing changes within 4–6 weeks.",
  },
  {
    id: 6,
    title: "Do you offer online training?",
    answer:
      "Yes, we provide online coaching and workout plans so you can stay consistent wherever you are.",
  },
];

const Faq = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleFAQ = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="py-20 bg-black text-gray-100">
      <div className="px-4 md:px-6 max-w-[85rem] mx-auto">
        {/* -------- Heading -------- */}
        <div className="mb-16">
          <h2 className="font-heading text-[60px] md:text-[70px] lg:text-[90px]">
            FAQ
          </h2>
        </div>

        {/* -------- FAQ Items -------- */}
        <div className="space-y-6">
          {Questions.map((item) => {
            const isOpen = activeId === item.id;

            return (
              <div key={item.id} className="border-t border-white/10 pt-6">
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full flex justify-between items-start text-left"
                >
                  <h3 className="font-body text-[16px] md:text-[22px] ">
                    {item.title}
                  </h3>

                  <span
                    className={`text-[24px] md:text-[28px] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "max-h-[200px] opacity-100 mt-4"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-[14px] lg:text-[16px] xl:text-[16px] leading-8 max-w-[700px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t mt-8 border-white/10"></div>
      </div>
    </section>
  );
};

export default Faq;
