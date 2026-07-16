import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { scrollToElement } from "../utils/scrollUtils";

const Hero = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.9], [1, 0.8, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.95, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [0, -20, -50]);

  const handleGiteClick = (e) => {
    e.preventDefault();
    scrollToElement("Gite");
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden"
      id="top"
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80')",
          filter: "brightness(0.45) saturate(1.1)",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80" />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-4"
        style={{ opacity, scale, y }}
      >
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight drop-shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-clu-accent to-blue-300">
            Sestriere 2026
          </span>
        </motion.h1>

        <motion.p
          className="mt-4 text-2xl sm:text-3xl font-light tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Vacanzina CLU
        </motion.p>

        <motion.div
          className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl italic font-medium text-clu-accent/90"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          «Gli andarono dietro»
          <span className="block text-sm sm:text-base font-light text-gray-300 mt-1">
            (Mc 1,20)
          </span>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <a
            href="#Gite"
            onClick={handleGiteClick}
            className="px-8 py-4 bg-clu-accent text-white font-bold text-lg uppercase tracking-wider rounded-full shadow-xl hover:shadow-2xl hover:bg-blue-400 transition-all duration-300 transform hover:-translate-y-1"
          >
            Scopri le gite
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 0.6, 0]),
        }}
      >
        <div className="w-8 h-12 rounded-full border-2 border-white/30 flex justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-clu-accent rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;