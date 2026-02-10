/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white py-10 px-6">
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
    
    {/* 👤 Left - Name or Logo */}
    <div className="text-lg font-semibold tracking-wide text-center ">
      © 2025 Sharmin Akter Reka. All rights reserved.
    </div>

    {/* 🌐 Center - Social Icons */}
    <div className="flex justify-center items-center gap-8 text-2xl  ">
      <a
        href="https://github.com/Rika4698"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400 transition-colors duration-300"
      >
        <i className="fab fa-github"></i>
      </a>
      <a
        href="https://www.linkedin.com/in/sharmin-rika-2b17a42b4/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400 transition-colors duration-300"
      >
        <i className="fab fa-linkedin"></i>
      </a>
       <a
        href="https://www.facebook.com/sharmin.rika.46/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-purple-400 transition-colors duration-300"
        aria-label="Facebook"
      >
        <i className="fab fa-facebook-f"></i>
      </a>
    </div>

    {/* 📄 Right - Navigation */}
    <div className="flex gap-4 text-sm">
      <a href="#home" className="hover:text-purple-400 transition-colors duration-300">
        Home
      </a>
      <a href="#journey" className="hover:text-purple-400 transition-colors duration-300">
        Journey
      </a>
      <a href="#projects" className="hover:text-purple-400 transition-colors duration-300">
        Projects
      </a>
    </div>
  </div>
</footer>

  );
};

export default Footer;
