import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

// Import your gallery images
import img1 from "../assets/gallery/img1.jpeg";
import img2 from "../assets/gallery/img2.jpeg";
import img3 from "../assets/gallery/img3.jpeg";
import img4 from "../assets/gallery/img4.jpeg";
import img5 from "../assets/gallery/img5.jpeg";
import img6 from "../assets/gallery/img6.jpeg";
import img7 from "../assets/gallery/img7.jpeg";
import img8 from "../assets/gallery/img8.jpeg";
import img9 from "../assets/gallery/img9.jpeg";
import img10 from "../assets/gallery/img10.jpeg";
import img11 from "../assets/gallery/img11.jpeg";
import img12 from "../assets/gallery/img12.jpeg";
import img13 from "../assets/gallery/img13.jpeg";
import img14 from "../assets/gallery/img14.jpeg";
import img15 from "../assets/gallery/img15.jpeg";

const Gallery = () => {
  const images = [
    img1, img2, img3, img4, img5,
    img6, img7, img8, img9, img10,
    img11, img12, img13, img14, img15,
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-yellow-50">
      <div className="max-w-7xl mx-auto px-6"> {/* wider container */}
        <h2 className="text-5xl font-bold text-center text-red-700 mb-14">
          Our Gallery
        </h2>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination, Navigation, Autoplay]}
          className="rounded-3xl shadow-2xl"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="overflow-hidden rounded-3xl shadow-xl group">
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-[450px] object-cover transform group-hover:scale-110 transition duration-700"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Gallery;
