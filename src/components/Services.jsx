import React from "react";
import { FaBirthdayCake, FaBriefcase, FaHeart, FaUsers } from "react-icons/fa"; // modern icons

const servicesData = [
  {
    icon: <FaHeart size={40} className="text-red-600 mb-4 transition-transform duration-500" />,
    title: "Weddings",
    description: "Make your special day unforgettable with authentic Ethiopian cuisine.",
  },
  {
    icon: <FaBriefcase size={40} className="text-red-600 mb-4 transition-transform duration-500" />,
    title: "Corporate Events",
    description: "Delicious meals for team lunches, conferences, and business gatherings.",
  },
  {
    icon: <FaBirthdayCake size={40} className="text-red-600 mb-4 transition-transform duration-500" />,
    title: "Birthdays",
    description: "Celebrate birthdays with vibrant, flavorful dishes everyone loves.",
  },
  {
    icon: <FaUsers size={40} className="text-red-600 mb-4 transition-transform duration-500" />,
    title: "Private Parties",
    description: "Intimate gatherings served with passion and traditional flavors.",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-serif font-bold text-red-600 text-center mb-12">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="
                group
                bg-gray-50 
                p-8 
                rounded-xl 
                shadow-lg 
                hover:shadow-2xl 
                hover:scale-105 
                hover:bg-red-50
                hover:translate-y-[-5px] 
                hover:rotate-1
                transition-transform 
                duration-500 
                text-center
              "
              data-aos="fade-up"
              data-aos-delay={index * 200} // stagger animation
            >
              <div className="group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
