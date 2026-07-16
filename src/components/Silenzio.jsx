// src/components/Silenzio.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FaEye,
  FaMountain,
  FaHeart,
  FaUsers,
  FaFeather,
  FaRegSun,
} from "react-icons/fa";

const Silenzio = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cards = [
    {
      icon: FaEye,
      title: "Imparare a guardare",
      desc: "Chi non parla guarda. Il silenzio blocca la dispersione e costringe a farsi colpire dai dettagli del paesaggio, scoprendo che la realtà non è uno sfondo muto, ma un segno.",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: FaMountain,
      title: "La meta, la fatica, la compagnia",
      desc: "Il silenzio aiuta a tenere lo sguardo sulla meta, ad accogliere la fatica come parte della conquista e a sperimentare una solidarietà profonda con chi condivide lo sforzo.",
      color: "from-emerald-500 to-teal-400",
    },
    {
      icon: FaRegSun,
      title: "Il risveglio del Senso Religioso",
      desc: "Davanti alla grandiosità della montagna, lo stupore emerge. Il silenzio crea lo spazio interiore per ascoltare quel richiamo verso l'Infinito, verso il Mistero.",
      color: "from-amber-500 to-orange-400",
    },
  ];

  return (
    <section className="w-full bg-white py-16" id="Silenzio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeIn}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-clu-primary">
              Il silenzio che educa
            </h2>
            <p className="text-lg text-gray-600 font-light leading-relaxed mt-4 max-w-3xl mx-auto">
              Nel movimento di CL, il silenzio non è solo una pausa, ma uno strumento educativo per guardare, desiderare e riconoscere la presenza del Mistero.
            </p>
          </div>

          {/* Introduzione */}
          <motion.div
            className="relative bg-gradient-to-br from-clu-primary/5 to-clu-accent/5 rounded-3xl p-8 md:p-12 border border-clu-accent/20 mb-16"
            variants={fadeIn}
          >
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed italic">
                «Il silenzio durante la gita non è una regola formale, ma un invito a fare un'esperienza più densa: godere della bellezza, legarsi ai compagni e ricordarsi che c'è un significato più grande dietro le cose che guardiamo.»
              </p>
              <div className="mt-4 text-right text-clu-accent font-semibold">
                — don Luigi Giussani
              </div>
            </div>
          </motion.div>

          {/* Card dei tre punti */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { delay: index * 0.15, duration: 0.6 } },
                }}
                whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -12px rgba(0,0,0,0.2)" }}
                className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <card.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-clu-primary mb-4">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Citazione finale */}
          <motion.div
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-clu-primary/10 to-clu-accent/10 p-8 border border-clu-primary/10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-24 h-24 bg-clu-primary/20 rounded-full flex items-center justify-center">
                <FaFeather className="text-4xl text-clu-primary" />
              </div>
              <div>
                <p className="text-xl text-gray-800 font-medium leading-relaxed">
                  «Il silenzio crea lo spazio interiore affinché lo stupore, quello che Giussani definisce "Senso Religioso", possa emergere, essere ascoltato e riconosciuto, senza essere soffocato dalla distrazione.»
                </p>
                <div className="mt-4 flex items-center gap-2 text-clu-accent">
                  <FaHeart className="text-sm" />
                  <span className="font-semibold">Camminare in silenzio è già pregare</span>
                </div>
              </div>
            </div>
            {/* Decorazione angolare */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-clu-accent/5 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-clu-primary/5 rounded-full blur-2xl" />
          </motion.div>

          {/* CTA (opzionale) */}
          <motion.div
            className="text-center mt-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <a
              href="#Gite"
              className="inline-block px-10 py-4 bg-clu-accent text-white font-bold text-lg uppercase tracking-wide rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              Scopri le nostre gite
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Silenzio;