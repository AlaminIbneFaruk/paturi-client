import React, { useState } from "react";
import Banner from "../../Shared/Banner";
import Swal from "sweetalert2";

const ReservationForm = () => {
  const bannerSlide = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1470&auto=format&fit=crop",
      title: "Reserve Our Restaurant",
      subtitle:
        "Secure your table for an unforgettable culinary journey and exceptional service.",
      ctaText: "Book Now",
      overlay: "center",
      location: "/appointment",
    },
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
    requests: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!form.name || !form.email || !form.date || !form.time || !form.guests) {
      Swal.fire({
        icon: "error",
        title: "Incomplete Form",
        text: "Please fill in all required fields.",
      });
      return;
    }

    // Save reservation to localStorage
    const existingReservations =
      JSON.parse(localStorage.getItem("reservations")) || [];
    existingReservations.push(form);
    localStorage.setItem("reservations", JSON.stringify(existingReservations));

    // Show success message
    Swal.fire({
      icon: "success",
      title: "Reservation Confirmed!",
      text: `Thank you ${form.name}, your table has been booked.`,
    });

    // Reset form
    setForm({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: 1,
      requests: "",
    });
  };

  return (
    <>
      <Banner bannerSlides={bannerSlide} />
      <div className="mx-auto px-4 py-4 lg:py-12 flex justify-center items-center gap-20 md:flex-row flex-col-reverse">
        <form
          className="bg-white p-6 shadow-lg rounded-lg space-y-4 max-w-3xl w-full"
          onSubmit={handleSubmit}
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            Reserve a Table
          </h2>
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
              value={form.name}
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
              value={form.email}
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
              value={form.phone}
              onChange={handleChange}
              className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-700"
              >
                Date *
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>
            <div>
              <label
                htmlFor="time"
                className="block text-sm font-medium text-gray-700"
              >
                Time *
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="guests"
              className="block text-sm font-medium text-gray-700"
            >
              Guests *
            </label>
            <select
              id="guests"
              name="guests"
              value={form.guests}
              onChange={handleChange}
              className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            >
              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i === 0 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="requests"
              className="block text-sm font-medium text-gray-700"
            >
              Special Requests
            </label>
            <textarea
              id="requests"
              name="requests"
              rows={3}
              value={form.requests}
              onChange={handleChange}
              className="mt-1 p-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary"
          >
            Reserve Table
          </button>
        </form>
        <div>
          <img src="https://img.freepik.com/free-photo/indoors-banquet-tableware-event-concept_53876-41409.jpg?t=st=1768224872~exp=1768228472~hmac=451af513baf58234b3add381fedfb24c362fe38818e5793ea19a921becbb6c0c" alt="Reservation" className="rounded-lg shadow-lg lg:w-480 w-full" />
        </div>
      </div>
    </>
  );
};

export default ReservationForm;
