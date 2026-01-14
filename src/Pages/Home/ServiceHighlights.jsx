import { FaMotorcycle, FaUtensils, FaCalendarCheck } from "react-icons/fa";

const services = [
  {
    title: "Fast Home Delivery",
    description:
      "Get your favorite dishes delivered hot and fresh to your doorstep.",
    cta: "Order Now",
    href: "/menu",
    icon: FaMotorcycle,
  },
  {
    title: "Dine-In Food Serving",
    description:
      "Enjoy a comfortable dine-in experience with freshly prepared meals.",
    cta: "View Menu",
    href: "/menu",
    icon: FaUtensils,
  },
  {
    title: "Table Reservation",
    description: "Book your table in advance and skip the waiting time.",
    cta: "Book Table",
    href: "/appointment",
    icon: FaCalendarCheck,
  },
];

export default function ServiceHighlights() {
  return (
    <section aria-labelledby="services-heading" className=" py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="services-heading"
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
          >
            Our Services
          </h2>
          <p className="mt-4 text-base text-gray-600">
            Everything you need for a delightful dining experience — at home or
            in our restaurant.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:mt-16 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-2xl bg-white p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                data-aos="fade-down"
                data-aos-easing="linear"
                data-aos-duration="1500"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-b from-primary-content/75 to-transparent text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white justify-self-center">
                  <Icon size={40} aria-hidden="true" />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {service.description}
                </p>

                {/* CTA */}
                <a
                  href={service.href}
                  className="mt-6 inline-flex items-center font-medium text-orange-600 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
                >
                  {service.cta}
                  <span className="ml-2 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
