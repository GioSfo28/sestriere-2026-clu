import React from "react";
import { FaEnvelope, FaInstagram, FaArrowUp } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gray-900 text-white py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contenuto principale */}
        <div className="flex flex-col items-center gap-6">
          {/* Nome / Logo */}
          <div className="text-center">
            <h3 className="text-xl font-bold text-clu-accent">
              Sestriere <span className="text-white font-light">2026</span>
            </h3>
            <p className="text-sm text-gray-400 mt-1">Vacanzina CLU</p>
          </div>

          {/* Divider */}
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent" />

          {/* Copyright e credito */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} CLU Sestriere. Tutti i diritti riservati.
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Realizzato da{' '}
              <a
                href="https://www.giorgiosforza.it"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-clu-accent transition-colors duration-300"
              >
                Giorgio Sforza
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Pulsante Torna su */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-10 h-10 bg-clu-accent text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-400 transition-all duration-300 z-50"
        aria-label="Torna su"
      >
        <FaArrowUp className="text-sm" />
      </motion.button>
    </footer>
  );
};

export default Footer;