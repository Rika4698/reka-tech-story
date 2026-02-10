/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

export default function Goals() {
  return (
    <section className=" flex items-center justify-center  min-h-screen text-white bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-6 py-14">
      


      <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }} className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl shadow-slate-900 rounded-3xl p-10 mx-auto">
        
        {/* Left side - heading */}
        <motion.div
  animate={{ y: [0, -5, 0] }}
  initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
   transition={{ duration: 1.2, delay: 0.3, type: "tween" }}
   className="order-2 lg:order-1"
        >
            <p className="text-lg leading-relaxed text-white/90 hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] p-6 rounded-xl bg-gray-700/25 border border-white/10 backdrop-blur-md transition-all duration-300">
          I aspire to become a <span className="font-semibold text-purple-500">full-stack engineer</span> who not only builds scalable applications but also mentors aspiring developers. I aim to contribute to <span className="font-semibold text-purple-500">open-source projects</span> and create technology that <span className="font-semibold text-purple-500">positively impacts society</span>.
        </p>
        </motion.div>

        {/* Right side - paragraph */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, type: "tween" }}
          className="text-lg md:text-xl text-gray-100 leading-relaxed tracking-wide order-1 lg:order-2"
        >
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-tr from-[#e371f2] to-[#7c64e4] bg-clip-text text-transparent text-center">
          My Tech Career Goals
        </h2>
        </motion.div>
      </motion.div>
    </section>
  );
}
