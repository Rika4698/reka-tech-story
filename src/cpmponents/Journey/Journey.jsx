/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion,  AnimatePresence  } from "framer-motion";



const Journey = () => {
 const [selectedCert, setSelectedCert] = useState(null);

  // Certificate image paths
  const certificates = {
    "Programming Hero": "https://i.ibb.co.com/nqg35Y15/PH-certificate.jpg",
    NGPC: "https://i.ibb.co.com/Wv9XLV28/a56d24c2-ea81-4676-8151-9af161d656c1.jpg",
    ICPC: "https://i.ibb.co.com/HDPgnBv9/f93f6824-2ca1-4365-aadc-9e9d0a4abc88.jpg",
  };

  const handleCertClick = (name) => {
    setSelectedCert(name);
  };

  return (
    <section id="journey" className="py-20 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      {/* Heading */}
      <motion.h2
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-bl from-[#d35be3] to-[#6a4cf7] bg-clip-text text-transparent text-4xl font-bold mb-12 text-center"
      >
        My Journey into Tech
        <div className="h-1 w-auto sm:w-[400px] mx-auto bg-gradient-to-r from-[#db3bf0] to-[#6a4cf7] rounded-full mb-6 mt-4" />
      </motion.h2>
      

      {/* Paragraphs */}
      <div className="flex flex-col gap-16">
        {/* 1st paragraph - left */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:flex text-left mx-4"
        >
          <div className="border-l-4 border-[#db3bf0] pl-6 text-lg leading-relaxed md:w-1/2">
            In higher secondary school, I studied ICT where I had a basic
            knowledge of HTML, CSS and programming which made me interested in
            learning about programming and development.
          </div>
        </motion.div>

        {/* 2nd paragraph - right */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:flex flex-row-reverse text-right mx-4"
        >
          <div className="border-r-4 border-[#db3bf0] pr-6 text-lg leading-relaxed md:w-1/2">
            Then after HSC, I did my honors in Computer Science & Engineering
            at the Institute of Science Trade & Technology, National University,
            where I got a lot of ideas about programming, web development,
            websites, networking.
          </div>
        </motion.div>

        {/* 3rd paragraph - left */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:flex text-left mx-4"
        >
          <div className="border-l-4 border-[#db3bf0] pl-6 text-lg leading-relaxed md:w-1/2  ov">
            After learning HTML, CSS, JavaScript well, I became interested in
            working professionally in web development. To learn different
            languages and their frameworks, I took a course at{" "}
            <span
              onClick={() => handleCertClick("Programming Hero")}
              className="text-[#db3bf0] underline cursor-pointer font-semibold"
            >
              Programming Hero
            </span>
            . I completed Level 1 of the course. Since my honors studies, I have
            been solving programming problems and participating in contests
            like{" "}
            <span
              onClick={() => handleCertClick("NGPC")}
              className="text-[#db3bf0] underline cursor-pointer font-semibold"
            >
              NGPC
            </span>{" "}
            (National Girl's Programming Contest) and {" "}
            <span
              onClick={() => handleCertClick("ICPC")}
              className="text-[#db3bf0] underline cursor-pointer font-semibold"
            >
              ICPC 
            </span> (International Collegiate Programming Contest)
            . My skills have increased with each project which has led me to a professional path in software development.
          </div>
        </motion.div>
      </div>

      {/* Modal for certificates */}
     <AnimatePresence>
  {selectedCert && (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
      onClick={() => setSelectedCert(null)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative bg-white p-4 rounded-xl max-w-2xl w-full"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ❌ Close Button */}
        <button
          onClick={() => setSelectedCert(null)}
          className="absolute top-2 right-2 text-gray-600 hover:text-red-500 text-xl font-bold"
        >
          ×
        </button>

        {/* 📄 Certificate Image */}
        <img
          src={certificates[selectedCert]}
          alt={selectedCert}
          className="w-full h-auto max-h-[80vh] object-contain rounded"
        />
        <p className="text-center text-black mt-2 font-semibold">
          {selectedCert} Certificate
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </section>
  );
};

export default Journey;
