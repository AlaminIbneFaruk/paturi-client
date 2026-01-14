import Banner from "../../Shared/Banner";
import React, { useState } from "react";
import Swal from "sweetalert2";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: "error",
        title: "Incomplete Form",
        text: "Please fill in all required fields.",
      });
      return;
    }

    // Save contact message to localStorage
    const existingMessages =
      JSON.parse(localStorage.getItem("contactMessages")) || [];
    existingMessages.push(formData);
    localStorage.setItem("contactMessages", JSON.stringify(existingMessages));

    // Show success message
    Swal.fire({
      icon: "success",
      title: "Message Sent!",
      text: `Thank you ${formData.name}, your message has been received.`,
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "General Inquiry",
      message: "",
    });
  };

  const bannerSlides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1464&auto=format&fit=crop",
      title: "Get in Touch with Us",
      subtitle:
        "We’re here to answer your questions, take reservations, and listen to your feedback.",
      ctaText: "Contact Us",
      overlay: "center",
      secondaryImage:
        "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg",
    },
  ];

  return (
    <>
      <Banner bannerSlides={bannerSlides}></Banner>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <form
            className="bg-white p-6 shadow-lg rounded-lg space-y-4"
            onSubmit={handleSubmit}
            aria-label="Contact Form"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700"
              >
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              >
                <option>General Inquiry</option>
                <option>Reservation</option>
                <option>Feedback</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info + Map */}
          <div className="space-y-6">
            <div className="bg-white p-6 shadow-lg rounded-lg space-y-2">
              <h3 className="text-xl font-semibold">Contact Info</h3>
              <p>
                Phone:{" "}
                <a
                  href="tel:+8801906-619990"
                  className="text-primary hover:underline"
                >
                  +8801906-619990
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@paturi.com"
                  className="text-primary hover:underline"
                >
                  info@paturi.com
                </a>
              </p>
              <p>Address: PF62+RWV, Jatrabari, Dhaka 1362</p>
            </div>

            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d913.2468532717304!2d90.4511770606041!3d23.712143522539197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b7001e33bcf1%3A0xe12efb3bcd68dd2d!2sKHAN%20COMPLEX!5e0!3m2!1sen!2sbd!4v1766848519215!5m2!1sen!2sbd"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Restaurant Location"
              ></iframe>
            </div>

            <div className="flex space-x-4 justify-center lg:justify-start text-2xl">
              <a href="#" className="hover:text-primary" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="hover:text-primary" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-primary" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
            </div>

            <div className="bg-white p-4 shadow-lg rounded-lg text-center">
              <h4 className="font-semibold">Operating Hours</h4>
              <p>Mon-Sun: 11:00 AM - 10:00 PM</p>
              <p>Peak Hours: 7:00 PM - 9:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
