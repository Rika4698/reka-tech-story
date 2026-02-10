/* eslint-disable no-unused-vars */
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Hero = () => {
  const ref = useRef(null);
  const { scrollY } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Slight parallax movement of background image on scroll
  const y = useTransform(scrollY, [0, 700], [0, 700]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Background image with scroll animation */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-[url('https://i.ibb.co.com/9mmqP9xy/coding-platform.jpg')] bg-cover bg-center"
      />

      {/* Glass text box */}
      <div className="relative z-10 flex items-center justify-center h-full mx-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl rounded-3xl p-10 max-w-3xl text-center text-white"
        >
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow">
            Hi, I'm <span className="bg-gradient-to-l from-[#cd6fd9] to-[#b341e3] bg-clip-text text-transparent leading-[0.70em] outline-none animate-dimlight box-reflect">Sharmin Akter Reka</span>
          </h1>
          <p className="text-lg md:text-xl leading-relaxed">
            Welcome to my journey — from childhood curiosity to the world of tech and creativity.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
