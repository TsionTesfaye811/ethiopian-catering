import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import FeaturedMenu from "../components/FeaturedMenu";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import BookingSection from "../components/BookingSection";

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <FeaturedMenu />
       <Gallery />
       <Testimonials />
       <BookingSection />      {/* Next sections: Gallery, Testimonials, etc. */}
    </div>
  );
};

export default Home;
