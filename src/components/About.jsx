import React from "react";
import aboutImage from "../assets/about.jpeg"; // your team/cooking image

const About = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-4 md:px-0">
        
        {/* Image */}
        <div
          className="md:w-1/2 mb-10 md:mb-0 md:ml-4"
          data-aos="fade-right"
        >
          <img
            src={aboutImage}
            alt="Our team cooking"
            className="rounded-xl shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text Content */}
        <div className="md:w-1/2 md:pl-12" data-aos="fade-left">
          <h2 className="text-4xl font-serif font-bold text-red-600 mb-6">
            About Us
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            At <span className="font-semibold">[Your Catering Name]</span>, we bring the authentic flavors of Ethiopia to your events.  
            Our passion is creating dishes that celebrate tradition, quality, and unforgettable taste.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            From freshly prepared injera and wot to tender tibs and flavorful kitfo, every dish is crafted with care by our experienced chefs.
          </p>
          <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
            See Our Menu
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
