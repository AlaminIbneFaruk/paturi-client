import {
  FaUtensils,
  FaShoppingCart,
  FaSmile,
  FaCalendarAlt,
  FaChair,
} from "react-icons/fa";

const deliverySteps = [
  {
    number: 1,
    icon: FaUtensils,
    title: "Choose Food",
    description: "Browse our menu and select your favorite dishes.",
  },
  {
    number: 2,
    icon: FaShoppingCart,
    title: "Place Order",
    description: "Add items to your cart and complete your order securely.",
  },
  {
    number: 3,
    icon: FaSmile,
    title: "Enjoy",
    description: "Get your food delivered fresh to your doorstep.",
  },
];

const reservationSteps = [
  {
    number: 1,
    icon: FaCalendarAlt,
    title: "Select Date",
    description: "Pick a convenient date and time for your visit.",
  },
  {
    number: 2,
    icon: FaChair,
    title: "Reserve Table",
    description: "Confirm your reservation quickly and easily online.",
  },
  {
    number: 3,
    icon: FaSmile,
    title: "Enjoy Dining",
    description: "Relax and enjoy your meal in our cozy restaurant.",
  },
];

const HowItWorks = ({ type = "delivery" }) => {
  const steps = type === "delivery" ? deliverySteps : reservationSteps;

  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        Samples
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          How It Works
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Simple steps to{" "}
          {type === "delivery"
            ? "get your food delivered"
            : "reserve your table"}
          .
        </p>
        {/* Steps */}
        <div className="mt-12 flex flex-col lg:flex-row items-center justify-center gap-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                data-aos="fade-down"
                data-aos-easing="linear"
                data-aos-duration="1500"
              >
                <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 text-orange-600 text-xl font-bold mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-gray-600 text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
