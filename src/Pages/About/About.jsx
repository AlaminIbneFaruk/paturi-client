import React from "react";
import Banner from "../../Shared/Banner";
import WhyChooseUs from "./WhyChooseUs";
import {
  FaFacebook,
  FaInstagram,
  FaLeaf,
  FaLinkedin,
  FaShieldAlt,
  FaSmile,
  FaUtensils,
} from "react-icons/fa";

const teamMembers = [
  {
    id: 1,
    name: "Chef Antonio Rossi",
    role: "Head Chef",
    photo:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&q=80",
    bio: "Passionate about fresh ingredients and authentic Italian flavors.",
    socials: {
      facebook: "#",
      instagram: "#",
      linkedin: "#",
    },
  },
  {
    id: 2,
    name: "Maria Lopez",
    role: "Sous Chef",
    photo:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&q=80",
    bio: "Expert in desserts and modern plating techniques.",
    socials: {
      facebook: "#",
      instagram: "#",
      linkedin: "#",
    },
  },
  // Add more team members...
];

const About = () => {
  const bannerSlides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1470&auto=format&fit=crop",
      title: "About Our Restaurant",
      subtitle:
        "Serving fresh, flavorful meals made with quality ingredients and care since day one.",
      ctaText: "Learn More",
      overlay: "center",
      secondaryImage:
        "https://images.pexels.com/photos/35262424/pexels-photo-35262424.jpeg",
    },
  ];
  return (
    <div>
      <Banner bannerSlides={bannerSlides}></Banner>
      <WhyChooseUs />

      <section className=" text-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Restaurant Story */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Story</h2>
            <p className="text-lg text-gray-600">
              Founded in 2010, our restaurant has been dedicated to serving
              fresh, flavorful meals crafted with love and care. From a small
              neighborhood eatery to a beloved culinary destination, our journey
              is fueled by passion, creativity, and commitment to excellence.
            </p>
          </div>

          {/* Mission & Values */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <img
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80"
              alt="Mission"
              className="rounded-2xl shadow-lg"
            />
            <div>
              <h3 className="text-3xl font-semibold mb-4">
                Our Mission & Values
              </h3>
              <p className="text-gray-600 mb-4">
                We believe in using only the freshest ingredients, maintaining a
                hygienic and welcoming environment, and providing exceptional
                customer service. Our mission is to make every meal memorable,
                sustainable, and enjoyable.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Fresh Ingredients */}
                <div
                  className="card bg-base-100 shadow-md 
                hover:shadow-lg transition-shadow"
                >
                  <div className="card-body items-center text-center p-4">
                    <FaLeaf className="text-success text-2xl mb-2" />
                    <h3 className="text-sm font-semibold">Fresh Ingredients</h3>
                    <p className="text-xs text-gray-500">
                      Locally sourced, always fresh
                    </p>
                  </div>
                </div>

                {/* Hygiene */}
                <div
                  className="card bg-base-100 shadow-md 
                hover:shadow-lg transition-shadow"
                >
                  <div className="card-body items-center text-center p-4">
                    <FaShieldAlt className="text-primary text-2xl mb-2" />
                    <h3 className="text-sm font-semibold">Hygienic Kitchen</h3>
                    <p className="text-xs text-gray-500">
                      Safe and clean practices
                    </p>
                  </div>
                </div>

                {/* Service */}
                <div
                  className="card bg-base-100 shadow-md 
                hover:shadow-lg transition-shadow"
                >
                  <div className="card-body items-center text-center p-4">
                    <FaSmile className="text-warning text-2xl mb-2" />
                    <h3 className="text-sm font-semibold">Friendly Service</h3>
                    <p className="text-xs text-gray-500">
                      Fast and welcoming staff
                    </p>
                  </div>
                </div>

                {/* Affordable Meals */}
                <div
                  className="card bg-base-100 shadow-md 
                hover:shadow-lg transition-shadow"
                >
                  <div className="card-body items-center text-center p-4">
                    <FaUtensils className="text-error text-2xl mb-2" />
                    <h3 className="text-sm font-semibold">Affordable Meals</h3>
                    <p className="text-xs text-gray-500">
                      Quality food at fair prices
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chef & Team Profiles */}
          <div className="mb-16">
            <h3 className="text-3xl font-semibold text-center mb-12">
              Meet Our Team
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl shadow-sm p-6 text-center hover:shadow-lg transition-all"
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="font-semibold text-xl">{member.name}</h4>
                  <p className="text-gray-500 mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                  <div className="flex justify-center gap-4 text-gray-500">
                    {member.socials.facebook && (
                      <a href={member.socials.facebook}>
                        <FaFacebook />
                      </a>
                    )}
                    {member.socials.instagram && (
                      <a href={member.socials.instagram}>
                        <FaInstagram />
                      </a>
                    )}
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin}>
                        <FaLinkedin />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Restaurant & Kitchen Photos */}
          <div>
            <h3 className="text-3xl font-semibold text-center mb-12">
              Our Space & Kitchen
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <img
                src="https://i.pinimg.com/1200x/86/bd/cc/86bdcc19263574a7ff8c3f14a017ac35.jpg"
                alt="Restaurant Interior"
                className="rounded-2xl h-full object-cover shadow-lg hover:scale-105 transform transition-all"
              />
              <img
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80"
                alt="Kitchen Activity"
                className="rounded-2xl h-full object-cover shadow-lg hover:scale-105 transform transition-all"
              />
              <img
                src="https://i.pinimg.com/736x/f1/58/2b/f1582bd3daa39c7b163b12c961035c4c.jpg"
                alt="Dining Area"
                className="rounded-2xl h-full object-cover shadow-lg hover:scale-105 transform transition-all"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
