/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const Motivation = () => (
  <motion.section
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.8 }}
    className="max-w-4xl mx-auto py-16 px-6 bg-white rounded-xl shadow-md my-10"
  >
    <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">
      What Motivates Me Every Day
    </h2>
    <p className="text-lg text-gray-700 leading-relaxed">
      I am driven by the challenge of solving real-world problems and creating tools that
      make life easier for people. The rapid evolution of technology keeps me excited to
      learn and innovate constantly.
    </p>
  </motion.section>
);

export default Motivation;
