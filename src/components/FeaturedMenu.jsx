import React, { useState } from "react";
import dish1 from "../assets/dish1.jpeg";
import dish2 from "../assets/dish2.jpeg";
import dish3 from "../assets/dish3.jpeg";
import dish4 from "../assets/dish4.jpeg";

const menuData = [
  {
    id: 1,
    name: "Doro Wat",
    description: "Spicy Ethiopian chicken stew served with injera.",
    category: "Meat",
    image: dish1,
  },
  {
    id: 2,
    name: "Shiro",
    description: "Smooth chickpea stew, perfect with injera.",
    category: "Vegan",
    image: dish2,
  },
  {
    id: 3,
    name: "Kitfo",
    description: "Minced raw beef seasoned with Ethiopian spices.",
    category: "Meat",
    image: dish3,
  },
  {
    id: 4,
    name: "Vegetable Platter",
    description: "Assorted fresh veggies with traditional sides.",
    category: "Special",
    image: dish4,
  },
];

const categories = ["All", "Vegan", "Meat", "Special"];

const FeaturedMenu = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMenu =
    selectedCategory === "All"
      ? menuData
      : menuData.filter((dish) => dish.category === selectedCategory);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-serif font-bold text-red-600 text-center mb-8">
          Featured Menu
        </h2>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 space-x-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
                selectedCategory === cat
                  ? "bg-red-600 text-white"
                  : "bg-white text-red-600 border border-red-600 hover:bg-red-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredMenu.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-transform duration-500"
              data-aos="fade-up"
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold mb-2">{dish.name}</h3>
                <p className="text-gray-700">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
