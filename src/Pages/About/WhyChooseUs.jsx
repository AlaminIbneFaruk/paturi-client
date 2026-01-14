import { FaLeaf, FaUtensils, FaMotorcycle, FaDollarSign } from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: FaLeaf,
    title: "Fresh Ingredients",
    description: "We use only the freshest ingredients in every dish.",
  },
  {
    id: 2,
    icon: FaUtensils,
    title: "Hygienic Kitchen",
    description: "Our kitchen meets the highest hygiene and safety standards.",
  },
  {
    id: 3,
    icon: FaMotorcycle,
    title: "Fast Delivery",
    description: "Quick and reliable delivery to your doorstep.",
  },
  {
    id: 4,
    icon: FaDollarSign,
    title: "Affordable Pricing",
    description: "Delicious meals that won’t break your budget.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Why Choose Us
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We take pride in quality, hygiene, and service to make every meal
          memorable.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="flex flex-col items-center bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition duration-300"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 text-orange-600 text-2xl mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                {feature.description && (
                  <p className="mt-2 text-gray-600 text-sm">
                    {feature.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
