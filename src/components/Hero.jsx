import { motion } from "framer-motion";
import heroImage from "../assets/profile-centered.jpeg";

function Hero() {
  const handleScrollToSection = (id) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center bg-gray-950 text-white text-center px-6 overflow-hidden pt-20 grid-bg"
    >
      {/* Ambient decorative glowing backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-purple-600/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10 text-left">
        
        {/* Left Section: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 space-y-6 md:pr-6"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 tracking-wide uppercase">
            <span>🚀 Available for Opportunities</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Hi, I’m <span className="gradient-text font-extrabold">Abednego Kaume</span> 👋
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 font-medium font-sans">
            Computer Science Student | Software Developer | OCA Java SE 8 Certified
          </p>
          
          <p className="text-gray-400 max-w-lg leading-relaxed text-sm sm:text-base font-sans">
            Passionate about building scalable web applications, enterprise Java EE solutions, and cross-platform mobile apps. Interning at Systech Limited, bringing enterprise solutions to life.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => handleScrollToSection("#projects")}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-blue-500/20 hover:scale-[1.03] transition-all duration-300"
            >
              View My Work
            </button>
            <button
              onClick={() => handleScrollToSection("#contact")}
              className="px-8 py-3.5 bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white font-semibold rounded-full border border-gray-800 hover:border-gray-700 transition-all duration-300"
            >
              Get in Touch
            </button>
          </div>
        </motion.div>

        {/* Right Section: Avatar with animated borders */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:col-span-5 flex justify-center md:justify-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            
            {/* Spinning decorative outline ring */}
            <motion.div
              className="absolute inset-0 rounded-full border border-dashed border-blue-500/40"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            ></motion.div>

            {/* Glowing gradient background ring */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 opacity-20 blur-xl animate-pulse"></div>

            {/* Main Avatar Container */}
            <div className="absolute inset-3 rounded-full bg-gradient-to-tr from-blue-500 via-purple-600 to-pink-500 p-1.5 shadow-2xl">
              <div className="w-full h-full rounded-full bg-gray-950 overflow-hidden">
                <img
                  src={heroImage}
                  alt="Abednego Kaume"
                  className="w-full h-full rounded-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Float badges for decoration */}
            <div className="absolute -top-2 -right-2 bg-gray-900 border border-gray-800/80 p-2.5 rounded-2xl shadow-xl flex items-center space-x-1.5 hover:-translate-y-1 transition duration-300">
              <span className="text-xl">☕</span>
              <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Java Expert</span>
            </div>
            
            <div className="absolute -bottom-2 -left-2 bg-gray-900 border border-gray-800/80 p-2.5 rounded-2xl shadow-xl flex items-center space-x-1.5 hover:-translate-y-1 transition duration-300">
              <span className="text-xl">⚛️</span>
              <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">React Dev</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 rounded-full border-2 border-gray-700 flex justify-center p-1 cursor-pointer"
          onClick={() => handleScrollToSection("#about")}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
