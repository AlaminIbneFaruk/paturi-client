const AppointmentCTA = () => {
  return (
    <section
      className="relative bg-gray-900 text-white py-20 flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1470&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 sm:px-12 max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Book Your Table Today
        </h2>
        <p className="text-gray-200 text-lg sm:text-xl mb-8">
          Reserve your spot instantly and enjoy a seamless dining experience with friends and family.
        </p>

        <a
          href="/reservation"
          className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition transform hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
        >
          Book a Table
        </a>
      </div>
    </section>
  );
};

export default AppointmentCTA;
