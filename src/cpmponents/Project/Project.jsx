/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const Project = () => (
  <section id="projects" className="relative w-full min-h-[80vh] text-white bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
  <div
    
    className="max-w-6xl mx-auto py-16 px-6"
  >
    {/* Header */}

    <motion.div
    initial={{ opacity: 0, y: -100 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="py-10"
  >
    <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-[#76c7f0] to-[#8e44ad] bg-clip-text text-transparent">
      My Work in Web Development & Research
    </h2>
    <p className="text-center text-white/80 mb-12 max-w-3xl mx-auto">
      I am passionate about both creating functional web applications and advancing machine learning research. Here are some of the highlights of my journey.
    </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
      {/* Web Dev Projects */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
  initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
   transition={{ duration: 1.2, delay: 0.3, type: "tween" }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl hover:shadow-[0_0_25px_-5px_rgba(255,255,255,0.5)] hover:bg-white/20   "
      >
        <h3 className="text-2xl font-semibold mb-4">👨‍💻 Web Development Projects</h3>
        <p className="text-white/80 text-sm leading-relaxed">
           I have built dynamic and responsive websites using React, Tailwind CSS, and modern JavaScript frameworks. My projects focus on clean UI, accessibility, performance, and interactivity. I enjoy applications and solving real-world problems through code.
        </p>
        <ul className="space-y-3 mt-8">
          <li>
            <a
              href="https://my-portfolio-df10f.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              • Personal Portfolio Website
            </a>
          </li>
          <li>
            <a
              href="https://my-portfolio-df10f.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              • Survey Swift Web Application (MERN)
            </a>
          </li>
          <li>
            <a
              href="https://blog-app-xi-ruby-23.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              • Blogger Platform (NextJS + Redux Toolkit)
            </a>
          </li>
        </ul>
      </motion.div>

      {/* Research Work */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, type: "tween" }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl hover:shadow-[0_0_25px_-5px_rgba(255,255,255,0.5)] hover:bg-white/20  "
      >
        <h3 className="text-2xl font-semibold mb-4">🧪 Research Work</h3>
        <p className="text-white/80 text-sm leading-relaxed">
          Alongside web development, I conducted academic research on disease prediction systems. My project, titled <span className="font-semibold">"Enhanced Thyroid Disease Prediction Through Machine Learning and Deep Learning: A Comparative Approach"</span>, compares Machine Learning and Deep Learning techniques for improving diagnostic accuracy using real-world datasets.
       </p>
        <ul className="space-y-3 mt-8">
          <li>
            <a
              href="https://drive.google.com/file/d/1FY3I0YXePuKl9yUqfA8DJ8adE6qsghWZ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              • Enhanced Thyroid Disease Prediction Through
Machine Learning and Deep Learning: A

Comparative Approach
            </a>
          </li>
         
        </ul>
      </motion.div>
    </div>
  </div>
</section>




);

export default Project;
