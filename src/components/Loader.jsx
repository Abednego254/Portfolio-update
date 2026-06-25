import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="h-screen w-screen flex items-center justify-center bg-gray-950 fixed inset-0 z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col items-center">
        {/* Animated glowing loader */}
        <div className="relative flex items-center justify-center">
          <motion.div
            className="w-16 h-16 border-4 border-t-blue-500 border-r-purple-500 border-b-transparent border-l-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
          ></motion.div>
          <motion.div
            className="absolute w-16 h-16 border border-blue-500/30 rounded-full animate-ping"
            style={{ animationDuration: "1.5s" }}
          ></motion.div>
        </div>

        {/* Text with glowing transition */}
        <motion.p
          className="mt-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-xl font-bold tracking-widest font-display"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          ABEDNEGO KAUME
        </motion.p>
        <motion.p
          className="mt-2 text-xs text-gray-500 uppercase tracking-widest"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.4 }}
        >
          Loading Portfolio...
        </motion.p>
      </div>
    </motion.div>
  );
}
