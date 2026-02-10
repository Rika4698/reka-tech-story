/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const Childhood = () => {
  

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-6 py-16">
      <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }} className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10">
        
        {/* Left side - heading */}
        <motion.div
  animate={{ y: [0, -5, 0] }}
  initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
   transition={{ duration: 1.2, delay: 0.3, type: "tween" }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#6398f3] drop-shadow-lg">
            How I First Became Interested in Technology
          </h2>
        </motion.div>

        {/* Right side - paragraph */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, type: "tween" }}
          className="text-lg md:text-xl text-gray-100 leading-relaxed tracking-wide"
        >
          <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5"
            >
            Since childhood, I was fascinated by the bright screens of our neighbor's computers.
            I was also curious about the functions and games of mobile phones.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
            I still remember playing with simple games and trying to understand how they worked.
            This curiosity sparked a lifelong interest in technology — something that still drives me today.
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Childhood;
