import React from "react";

const plans = [
  {
    id: 1,
    name: "Basic Plan",
    price: "Free",
    features: [
      "Access to Gym Floor",
      "Basic Equipment",
      "1 Training Session",
      "Locker Access",
      "No Personal Trainer",
    ],
    active: false,
  },
  {
    id: 2,
    name: "Starter Plan",
    price: "$9/month",
    features: [
      "All Basic Features",
      "5 Training Sessions",
      "Access to Classes",
      "Nutrition Guide",
      "No VIP Support",
    ],
    active: false,
  },
  {
    id: 3,
    name: "Premium Plan",
    price: "$19/month",
    features: [
      "All Starter Features",
      "Unlimited Access",
      "Personal Trainer",
      "Custom Workout Plan",
      "VIP Support",
    ],
    active: true, // highlight this one
  },
];

const PricingCard = () => {
  return (
    <section className="pt-40 pb-20">
      <div className="max-w-[85rem] mx-auto px-4 md:px-6">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-[1px] ${
                plan.active
                  ? "bg-gradient-to-b from-red-500/40 to-white/10"
                  : "bg-white/10"
              }`}
            >
              {/* INNER CARD */}
              <div className="h-full bg-[#0b0b0b] rounded-3xl p-8 flex flex-col justify-between">
                {/* TOP */}
                <div>
                  <h4 className="text-gray-400 text-sm mb-2">{plan.name}</h4>

                  <h2 className="text-3xl font-heading text-red-500 mb-6">
                    {plan.price}
                  </h2>

                  <div className="border-t border-white/10 mb-6"></div>

                  {/* FEATURES */}
                  <ul className="space-y-4">
                    {plan.features.map((item, index) => (
                      <li
                        key={index}
                        className="text-gray-300 text-sm flex items-center gap-3"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BUTTON */}
                <button
                  className={`mt-8 py-3  border transition ${
                    plan.active
                      ? "bg-red-500 text-white border-red-500 hover:bg-red-600"
                      : "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingCard;
