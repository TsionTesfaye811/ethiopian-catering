import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FeaturedMenu from "./components/FeaturedMenu";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./components/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Testimonials from "./components/Testimonials";
import BookingSection from "./components/BookingSection";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-20"> {/* padding top for fixed navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/FeaturedMenu" element={<FeaturedMenu />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/Testimonials" element={<Testimonials />} />
          <Route path="/BookingSection" element={<BookingSection/>} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
