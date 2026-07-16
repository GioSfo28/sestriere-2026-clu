import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaHiking,
  FaMountain,
  FaClock,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaSuitcase,
  FaWater,
  FaUtensils,
  FaSun,
  FaCloudRain,
  FaFirstAid,
  FaMap,
  FaPhone,
  FaLock,
  FaHourglassHalf,
  FaWalking,
  FaHatWizard,
} from "react-icons/fa";

const Gite = () => {
  const [activeTab, setActiveTab] = useState("media");

  const giteData = {
    media: {
      label: "Gita Media",
      icon: FaHiking,
      description: "Un percorso intermedio per godersi la montagna senza affaticarsi troppo. Adatto a tutti.",
      distance: "8 km",
      elevation: "350 m",
      duration: "3-4 ore",
      difficulty: "Media",
      meeting: "Piazzale funivia, ore 9:00",
      komoot: "https://www.komoot.com/tour/1234567890",
      notes: "Si consiglia di portare pranzo al sacco e borraccia. Il sentiero è ben segnalato.",
      availableFrom: new Date(2026, 7, 8, 17, 0, 0),
      gitaDate: "9 agosto 2026",
    },
    lunga: {
      label: "Gita Lunga",
      icon: FaMountain,
      description: "Un'escursione più impegnativa per chi ama camminare e vuole raggiungere vette panoramiche.",
      distance: "14 km",
      elevation: "750 m",
      duration: "5-6 ore",
      difficulty: "Alta",
      meeting: "Parcheggio Colle, ore 8:30",
      komoot: "https://www.komoot.com/tour/0987654321",
      notes: "Percorso con tratti esposti. Necessario essere ben allenati. Portare almeno 1.5 litri d'acqua.",
      availableFrom: new Date(2026, 7, 10, 17, 0, 0),
      gitaDate: "11 agosto 2026",
    },
    breve: {
      label: "Gita Breve",
      icon: FaSignOutAlt,
      description: "Un'escursione leggera e breve, perfetta per famiglie o per chi ha poco tempo.",
      distance: "4 km",
      elevation: "150 m",
      duration: "1.5-2 ore",
      difficulty: "Facile",
      meeting: "Piazzale hotel, ore 10:00",
      komoot: "https://www.komoot.com/tour/1122334455",
      notes: "Adatto anche ai bambini. Sentiero pianeggiante con bellissimi scorci.",
      availableFrom: new Date(2026, 7, 12, 17, 0, 0),
      gitaDate: "13 agosto 2026",
    },
  };

  const now = new Date();
  const getGitaStatus = (key) => {
    const gita = giteData[key];
    const isAvailable = now >= gita.availableFrom;
    return { isAvailable, availableDate: gita.availableFrom };
  };

  useEffect(() => {
    const currentStatus = getGitaStatus(activeTab);
    if (!currentStatus.isAvailable) {
      const firstAvailable = Object.keys(giteData).find(key => getGitaStatus(key).isAvailable);
      if (firstAvailable) {
        setActiveTab(firstAvailable);
      }
    }
  }, [activeTab]);

  const activeGita = giteData[activeTab];
  const { isAvailable, availableDate } = getGitaStatus(activeTab);

  const preparationTips = [
    { icon: FaSuitcase, title: "Zaino", description: "15-20 litri, leggero e con schienale traspirante" },
    { icon: FaWater, title: "Acqua", description: "Almeno 1 litro (più in caso di caldo)" },
    { icon: FaUtensils, title: "Pranzo al sacco", description: "Panini, frutta, snack energetici, barrette" },
    { icon: FaSun, title: "Protezione solare", description: "Crema SPF 50+, cappello o bandana" },
    { icon: FaCloudRain, title: "Giacca impermeabile", description: "Anche se il cielo è sereno, in montagna il tempo cambia" },
    { icon: FaFirstAid, title: "Kit di primo soccorso", description: "Cerotti, disinfettante, antinfiammatorio, medicinali personali" },
    { icon: FaMap, title: "Mappa / GPS", description: "Traccia del sentiero salvata offline sul telefono" },
    { icon: FaPhone, title: "Cellulare carico", description: "Con power bank e numeri di emergenza" },
    { icon: FaWalking, title: "Scarpe da trekking", description: "Robuste, già collaudate, con suola goretex" },
    { icon: FaHatWizard, title: "Abbigliamento a strati", description: "Maglia tecnica, felpa (fa freddo!), pantaloni lunghi" },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="w-full bg-gray-50" id="Gite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeIn}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-clu-primary">
              Le nostre gite
            </h2>
            <p className="text-lg text-gray-600 font-light leading-relaxed mt-4 max-w-3xl mx-auto">
              Ogni gita viene svelata la sera prima del suo svolgimento.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(giteData).map((key) => {
              const gita = giteData[key];
              const { isAvailable } = getGitaStatus(key);
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => {
                    if (isAvailable) setActiveTab(key);
                  }}
                  className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-clu-primary text-white shadow-lg scale-105"
                      : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                  } ${!isAvailable && "opacity-50 cursor-not-allowed"}`}
                  disabled={!isAvailable}
                  title={!isAvailable ? `Disponibile dal ${availableDate.toLocaleDateString('it-IT')} alle 17:00` : ""}
                >
                  <gita.icon className="text-xl" />
                  {gita.label}
                  {!isAvailable && <FaLock className="text-sm ml-1" />}
                </button>
              );
            })}
          </div>

          {/* Dettagli gita attiva */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100"
            >
              {isAvailable ? (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-3xl font-bold text-clu-primary mb-4 flex items-center gap-3">
                      <activeGita.icon className="text-clu-accent" />
                      {activeGita.label}
                      <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                        Disponibile!
                      </span>
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {activeGita.description}
                    </p>
                    <div className="space-y-4">
                      {[
                        { icon: FaMapMarkerAlt, label: "Distanza", value: activeGita.distance },
                        { icon: FaMountain, label: "Dislivello", value: activeGita.elevation },
                        { icon: FaClock, label: "Durata", value: activeGita.duration },
                        { icon: FaSignOutAlt, label: "Difficoltà", value: activeGita.difficulty },
                        { icon: FaMapMarkerAlt, label: "Ritrovo", value: activeGita.meeting },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <item.icon className="text-clu-accent text-xl" />
                          <div>
                            <span className="text-sm text-gray-500">{item.label}</span>
                            <p className="font-semibold text-gray-800">{item.value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    {activeGita.komoot && (
                      <a
                        href={activeGita.komoot}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#9fb53a] text-white font-bold rounded-xl shadow-md hover:bg-[#8da32f] transition-colors duration-300"
                      >
                        <FaExternalLinkAlt /> Percorso su Komoot
                      </a>
                    )}
                  </div>
                  <div className="bg-gradient-to-br from-clu-primary/5 to-clu-accent/5 rounded-2xl p-6 border border-clu-accent/20">
                    <h4 className="text-xl font-bold text-clu-primary mb-4">
                      <FaMap className="inline mr-2" /> Consigli per questa gita
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {activeGita.notes}
                    </p>
                    <div className="mt-4 bg-white/60 rounded-xl p-4">
                      <p className="text-sm text-gray-500">
                        <strong>Attenzione:</strong> Verifica sempre le condizioni meteo prima di partire.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 flex flex-col items-center gap-4">
                  <FaHourglassHalf className="text-6xl text-clu-accent/50" />
                  <h3 className="text-2xl font-bold text-gray-700">
                    {activeGita.label}
                  </h3>
                  <p className="text-gray-500 text-lg">
                    I dettagli di questa gita saranno disponibili a partire dal{" "}
                    <strong className="text-clu-primary">
                      {availableDate.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                    </strong>{" "}
                    alle <strong>17:00</strong>.
                  </p>
                  <div className="bg-gray-100 rounded-full px-6 py-2 text-sm text-gray-600 flex items-center gap-2">
                    <FaLock className="text-clu-accent" /> 
                    <span>Prossimamente</span>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* SEZIONE CONSIGLI DI PREPARAZIONE - SEMPRE VISIBILE */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeIn}
            className="mt-20 pt-12 border-t-2 border-gray-200"
          >
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-clu-primary flex items-center justify-center gap-3">
                <FaSuitcase className="text-clu-accent" />
                Come prepararsi alle gite
              </h3>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Consigli pratici per affrontare ogni escursione in sicurezza e comfort.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {preparationTips.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex items-start gap-3"
                >
                  <div className="w-10 h-10 bg-clu-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className="text-clu-primary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border border-clu-accent/20">
              <h4 className="font-bold text-clu-primary flex items-center gap-2 mb-2">
                <FaMap className="text-clu-accent" /> Raccomandazioni generali
              </h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Verifica sempre le previsioni meteo la sera prima.</li>
                <li>Controlla l'attrezzatura e lo zaino prima di partire</li>
                <li>Rispetta il passo della guida e segui le indicazioni durante il percorso.</li>
                <li>Porta con te un cambio asciutto da lasciare in auto (se disponibile).</li>
              </ul>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Gite;