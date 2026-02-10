/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */

import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";


const hobbies = [
  { icon: "🎨", title: "Painting & Art", from: "left" },
  { icon: "📚", title: "Reading Self-Help Books", from: "left" },
];

const hobby = [
  { icon: "✈️", title: "Exploring Places", from: "right" },
  { icon: "🧘‍♀️", title: "Mindfulness & Journaling", from: "right" },
];

const allHobbies = [...hobbies, ...hobby];

export default function Hobbies() {
  return (
    <section className="relative w-full min-h-screen overflow-visible text-white bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto pt-14 px-6"
      >
        <h2 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-[#db3bf0] to-[#6a4cf7] bg-clip-text text-transparent ">
          Hobbies & Passions Outside Work
        </h2>
      </motion.div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto py-20 px-6 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {allHobbies.map(({ icon, title, from }, i) => {
            const controls = useAnimation();
            const [ref, inView] = useInView({
              triggerOnce: false,
              threshold: 0.3,
            });

                useEffect(() => {
              if (inView) {
                controls.start({
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: 0.8,
                    delay: i * 0.2, // ✅ Smooth stagger
                    ease: "easeOut",
                  },
                });
              } else {
                controls.start({
                  opacity: 0,
                  x: from === "left" ? -25 : 50,
                  transition: { duration: 0.1 },
                });
              }
            }, [controls, inView, i, from]);


            return (
              <motion.div
                key={i}
                ref={ref}
                 initial={{ opacity: 0, x: from === "left" ? -25 : 50 }}
                animate={controls}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-bl-2xl rounded-tr-2xl shadow-lg hover:shadow-purple-500 hover:bg-white/20 "
              >
                <div className="text-5xl mb-4 text-center">{icon}</div>
                <h3 className="text-lg font-semibold text-center">{title}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
