import React, { useState } from "react";
import bookingImage from "../assets/booking-bg.jpeg"; // optional background image

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventDate: "",
    guests: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! We will contact you soon.`);
    setFormData({ name: "", email: "", eventDate: "", guests: "", message: "" });
  };

  return (
    <section
      className="py-20 bg-gradient-to-r from-yellow-50 to-red-50 relative"
      style={{
        backgroundImage: `url(${bookingImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Headline */}
        <h2 className="text-5xl font-bold text-white mb-4" data-aos="fade-up">
          Book Your Event
        </h2>
        <p className="text-lg md:text-xl text-yellow-400 mb-12" data-aos="fade-up" data-aos-delay="200">
          Let us bring authentic Ethiopian flavors to your special occasion!
        </p>

        <div className="flex flex-col md:flex-row md:space-x-12">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-3xl p-8 flex-1 mb-8 md:mb-0"
            data-aos="fade-right"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
            <input
              type="number"
              name="guests"
              placeholder="Number of Guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
            <textarea
              name="message"
              placeholder="Message / Special Requests"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              rows="4"
            ></textarea>
            <button
              type="submit"
              className="bg-red-600 text-white px-6 py-3 rounded-lg w-full hover:bg-red-700 transition transform hover:scale-105"
            >
              Submit Booking
            </button>
          </form>

          {/* Quick Contact Info */}
          <div className="flex-1 flex flex-col justify-center space-y-6" data-aos="fade-left">
            <h3 className="text-2xl font-bold text-white mb-4">Quick Contact</h3>
            <a
              href="tel:+251912345678"
              className="bg-yellow-400 text-red-700 px-6 py-3 rounded-lg inline-block hover:bg-yellow-500 transition transform hover:scale-105"
            >
              Call / WhatsApp: +251 912 345 678
            </a>
            <p className="text-white text-lg">
              Or send us a message using the form. We will get back to you quickly to plan your event!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
