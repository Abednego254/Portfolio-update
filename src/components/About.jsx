import { motion } from "framer-motion";
import logo from "../assets/profile-centered.jpeg";

function About() {
  return (
    <section id="about" className="py-24 bg-gray-950/40 relative overflow-hidden border-t border-gray-900">
      {/* Decorative background light */}
      <div className="absolute right-0 top-1/2 w-64 h-64 rounded-full bg-blue-500/5 blur-[80px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Avatar Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer soft glowing backdrop */}
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 opacity-30 blur-md group-hover:opacity-60 transition duration-500"></div>
              
              {/* Inner bordered container */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-1 bg-gray-900 border border-gray-800">
                <img
                  src={logo}
                  alt="Abednego Kaume"
                  className="w-full h-full rounded-full object-cover shadow-2xl"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Detailed Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display">
                About Me
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
            </div>

            <p className="text-gray-300 leading-relaxed font-sans text-base sm:text-lg">
              Hello 👋 I’m <span className="font-semibold text-white">Abednego Kaume</span>, a Computer Science graduate of Laikipia University (Upper Second Class Honours). I am passionate about software engineering, building reliable enterprise platforms, and solving complex problems with code.
            </p>

            <p className="text-gray-300 leading-relaxed font-sans text-sm sm:text-base">
              I am an <span className="font-semibold text-blue-400">Oracle Certified Associate (OCA) Java SE 8 Programmer</span>. During my Software Development Internship at <span className="font-semibold text-purple-400">Systech Limited</span> (Jan 2026 – Dec 2026), I wrote SCSS for <span className="font-semibold text-pink-400">Fundmaster</span>, the company's main pension administration product, and built <span className="font-semibold text-pink-400">VitalTrack</span>, an enterprise Java EE application. I wrote unit tests for every function and set up <span className="font-semibold text-white">Jenkins pipelines with Docker and GitHub Webhooks</span> that run them before each deployment and stop the release when a test fails.
            </p>

            <p className="text-gray-300 leading-relaxed font-sans text-sm sm:text-base">
              I have worked on <span className="font-semibold text-white">Fedora Linux</span> since 2025. My development stack spans responsive React and TypeScript front ends styled with SCSS and Tailwind, Spring Boot, Flask and Node.js backends, and mobile applications built with Flutter. I taught myself Flutter and Dart outside my curriculum, and I am dedicated to continuous learning and building user-first software.
            </p>

            <div className="pt-4">
              <a
                href="https://abed-cv.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-7 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/10 hover:scale-[1.02] transition-all duration-300"
              >
                View My Digital CV
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

export default About;
