import React from "react";
import heroImage from "../assets/hero.jpeg"; // import the image

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center h-screen"
      style={{ backgroundImage: `url(${heroImage})` }} // use the imported image
    >
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4">
        <h1
          data-aos="fade-up"
          className="text-5xl md:text-6xl font-serif text-yellow-200 font-bold mb-6"
        >
          Authentic Ethiopian Flavors for Your Events
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-lg md:text-xl text-white mb-8"
        >
          Bringing tradition and taste to every special occasion
        </p>
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="flex space-x-4"
        >
          <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
            Book Now
          </button>
          <button className="bg-yellow-400 text-red-700 px-6 py-3 rounded-lg hover:bg-yellow-500 transition">
            See Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
