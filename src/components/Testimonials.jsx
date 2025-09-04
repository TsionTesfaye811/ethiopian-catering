import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

// Sample testimonials (replace with real client data)
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Wedding Event",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Absolutely loved the experience! The service was outstanding and I felt valued as a customer.",
  },
  {
    name: "Michael Smith",
    role: "Corporate Dinner",
    image: "https://randomuser.me/api/portraits/men/35.jpg",
    quote:
      "A truly modern and professional team. Everything was handled smoothly and efficiently.",
  },
  {
    name: "Emily Carter",
    role: "Birthday Celebration",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    quote:
      "The attention to detail and customer service was top-notch. Highly recommended!",
  },
  {
    name: "David Brown",
    role: "Private Party",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    quote:
      "From start to finish, everything was just perfect. I’ll definitely come back again.",
  },
];

const Testimonials = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    review: "",
    photo: null,
  });

  const handleChange = (e) => {
    if (e.target.name === "photo") {
      setFormData({ ...formData, photo: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your review, ${formData.name}!`);
    setFormData({ name: "", role: "", review: "", photo: null });
    setIsModalOpen(false);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-yellow-50 to-white relative">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-red-700 mb-12">
          What Our Clients Say
        </h2>

        {/* Testimonials Carousel */}
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination, Navigation, Autoplay]}
          className="rounded-2xl"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white shadow-lg rounded-2xl p-8 text-center transform transition duration-500 hover:scale-105 hover:shadow-2xl">
                <div className="flex justify-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full border-4 border-yellow-300 shadow-md"
                  />
                </div>
                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                <h4 className="text-lg font-semibold text-gray-900">
                  {testimonial.name}
                </h4>
                <span className="text-sm text-red-600">{testimonial.role}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Leave a Review Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
          >
            Leave a Review
          </button>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-3xl p-8 max-w-lg w-full relative shadow-2xl">
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-2xl font-bold"
                onClick={() => setIsModalOpen(false)}
              >
                &times;
              </button>
              <h3 className="text-2xl font-bold mb-6 text-red-700 text-center">
                Submit Your Review
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="Event Type (Optional)"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleChange}
                  placeholder="Your Review"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                  rows="4"
                  required
                ></textarea>
                <div>
                  <label className="block mb-2 text-gray-700">Upload Photo (Optional):</label>
                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full text-gray-700"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-red-600 text-white px-6 py-3 rounded-lg w-full hover:bg-red-700 transition"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
