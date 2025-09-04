import React from "react";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-6 mt-12">
      <div className="container mx-auto text-center">
        <p className="mb-2">&copy; 2025 Ethiopian Catering. All rights reserved.</p>
        <div className="flex justify-center space-x-4 text-2xl">
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaFacebook /></a>
          <a href="#"><FaTiktok /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
