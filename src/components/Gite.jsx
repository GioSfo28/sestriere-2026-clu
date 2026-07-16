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
  const [activeSubTab, setActiveSubTab] = useState(0);

  const giteData = {
    media: {
      label: "Gita Media",
      icon: FaHiking,
      availableFrom: new Date(2026, 7, 8, 17, 0, 0),
      gitaDate: "9 agosto 2026",
      options: [
        {
          id: "lago-nero",
          name: "Lago Nero - Lago dei 7 Colori",
          distance: "9,51 km",
          elevation: "487 m",
          duration: "5 ore",
          difficulty: "Medio",
          meeting: "Piazzale funivia, ore 9:00",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/lago-nero-lago-dei-7-colori-79911715",
          description: "Un percorso che porta alla scoperta del Lago Nero e del Lago dei 7 Colori, due gioielli alpini dalle acque cristalline. Panorami mozzafiato sulle Alpi Cozie.",
        },
        {
          id: "monte-sises",
          name: "Passo San Giacomo - Monte Sises",
          distance: "13,19 km",
          elevation: "677 m",
          duration: "5-6 ore",
          difficulty: "Difficile",
          meeting: "Piazzale funivia, ore 9:00",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/sestriere-passo-san-giacomo-monte-sises-54337863",
          description: "Un'escursione che dal Passo San Giacomo porta fino alla vetta del Monte Sises (2.678 m). Un percorso tecnico con tratti ripidi che regala un panorama spettacolare.",
        },
        {
          id: "grand-puy-lauson",
          name: "Grand Puy - Lago Lauson",
          distance: "9,81 km",
          elevation: "647 m",
          duration: "3-4 ore",
          difficulty: "Medio",
          meeting: "Piazzale funivia, ore 9:00",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/grand-puy-lago-lauson-col-lauson-anello-79825430",
          description: "Un anello che tocca il Grand Puy (2.470 m) e il Lago Lauson, con panorami spettacolari sulla valle. Un'escursione completa e appagante, adatta anche a chi ha un buon allenamento.",
        },
      ],
    },
    lunga: {
      label: "Gita Lunga",
      icon: FaMountain,
      availableFrom: new Date(2026, 7, 10, 17, 0, 0),
      gitaDate: "11 agosto 2026",
      options: [
        {
          id: "monte-chaberton",
          name: "Monte Chaberton - Monginevro",
          distance: "15,88 km",
          elevation: "1.195 m",
          duration: "5-6 ore",
          difficulty: "Difficile",
          meeting: "Parcheggio Colle, ore 8:30",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/monte-chaberton-da-monginevro-claviere-52257087",
          description: "Una delle cime più iconiche delle Alpi Cozie. Il Monte Chaberton (3.073 m) domina la valle con la sua imponente presenza. Un'escursione per veri appassionati di alta montagna.",
        },
        {
          id: "monte-fraiteve",
          name: "Monte Fraiteve - Sestriere",
          distance: "18,08 km",
          elevation: "695 m",
          duration: "7-8 ore",
          difficulty: "Difficile",
          meeting: "Parcheggio Colle, ore 8:30",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/monte-fraiteve-sestriere-25-ago-16-14520217",
          description: "Un anello impegnativo che porta alla vetta del Monte Fraiteve (2.697 m). Panorama a 360° sulle Alpi, con vista sulla valle di Sestriere. Una delle cime più iconiche della zona.",
        },
        {
          id: "laux-albergian",
          name: "Laux - Lago dell'Albergian",
          distance: "18,04 km",
          elevation: "908 m",
          duration: "5-6 ore",
          difficulty: "Molto difficile",
          meeting: "Parcheggio Colle, ore 8:30",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/laux-lago-dellalbergian-180354144",
          description: "Un percorso impegnativo che porta a scoprire il Lago dell'Albergian (2.364 m), un gioiello nascosto tra le montagne. Natura incontaminata e silenzio assoluto.",
        },
      ],
    },
    breve: {
      label: "Gita Breve",
      icon: FaSignOutAlt,
      availableFrom: new Date(2026, 7, 12, 17, 0, 0),
      gitaDate: "13 agosto 2026",
      options: [
        {
          id: "chisonetto",
          name: "Diga del Chisonetto",
          distance: "5,13 km",
          elevation: "131 m",
          duration: "1.5-2 ore",
          difficulty: "Facile",
          meeting: "Piazzale hotel, ore 10:00",
          wikiloc: "https://it.wikiloc.com/percorsi-escursionismo/sestriere-diga-del-chisonetto-28168281",
          description: "Una piacevole passeggiata in anello fino alla Diga del Chisonetto (2.163 m). Percorso pianeggiante e adatto a tutti, con bellissimi scorci sul lago e sulla montagna.",
        },
      ],
    },
  };

  // 🔒 MODALITÀ TEST: tutte le gite sempre visibili
  const getGitaStatus = (key) => {
    const gita = giteData[key];
    return { isAvailable: true, availableDate: gita.availableFrom };
  };

  useEffect(() => {
    const currentCategory = giteData[activeTab];
    if (currentCategory && activeSubTab >= currentCategory.options.length) {
      setActiveSubTab(0);
    }
  }, [activeTab, activeSubTab]);

  const activeCategory = giteData[activeTab];
  const { isAvailable, availableDate } = getGitaStatus(activeTab);
  const activeGita = activeCategory?.options[activeSubTab] || activeCategory?.options[0];

  const preparationTips = [
    { icon: FaSuitcase, title: "Zaino", description: "15-20 litri, leggero e con schienale traspirante" },
    { icon: FaWater, title: "Acqua", description: "Almeno 1 litro (più in caso di caldo)" },
    { icon: FaUtensils, title: "Pranzo al sacco", description: "Panini, frutta, snack energetici, barrette" },
    { icon: FaSun, title: "Protezione solare", description: "Crema SPF 50+, cappello o bandana" },
    { icon: FaCloudRain, title: "Giacca impermeabile", description: "Anche se il cielo è sereno, in montagna il tempo cambia" },
    { icon: FaFirstAid, title: "Kit di primo soccorso", description: "Cerotti, disinfettante, antinfiammatorio, medicinali personali" },
    { icon: FaMap, title: "Mappa / GPS", description: "Traccia del sentiero salvata offline sul telefono" },
    { icon: FaPhone, title: "Cellulare carico", description: "Con power bank e numeri di emergenza" },
    { icon: FaWalking, title: "Scarpe da trekking", description: "Robuste, già collaudate, con suola scolpita" },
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
              Scegli il percorso che fa per te tra le tre categorie. Ogni gita ha diverse opzioni!
            </p>
          </div>

          {/* Tabs principali */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(giteData).map((key) => {
              const gita = giteData[key];
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => {
                    setActiveTab(key);
                    setActiveSubTab(0);
                  }}
                  className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-clu-primary text-white shadow-lg scale-105"
                      : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                  }`}
                >
                  <gita.icon className="text-xl" />
                  {gita.label}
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
              {/* Sottotabs */}
              {activeCategory.options.length > 1 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {activeCategory.options.map((option, index) => (
                    <button
                      key={option.id}
                      onClick={() => setActiveSubTab(index)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        activeSubTab === index
                          ? "bg-clu-primary text-white shadow-md"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {option.name}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Colonna sinistra: info */}
                <div>
                  <h3 className="text-2xl font-bold text-clu-primary mb-4 flex items-center gap-3">
                    <activeCategory.icon className="text-clu-accent" />
                    {activeGita.name}
                    <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium whitespace-nowrap">
                      Disponibile!
                    </span>
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {activeGita.description}
                  </p>

                  <div className="space-y-3">
                    {[
                      { icon: FaMapMarkerAlt, label: "Distanza", value: activeGita.distance },
                      { icon: FaMountain, label: "Dislivello", value: activeGita.elevation },
                      { icon: FaClock, label: "Durata stimata", value: activeGita.duration },
                      { icon: FaSignOutAlt, label: "Difficoltà", value: activeGita.difficulty },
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
                </div>

                {/* Colonna destra: mappa con pulsante */}
                <div>
                  <h4 className="text-xl font-bold text-clu-primary mb-4 flex items-center gap-2">
                    <FaMap className="text-clu-accent" />
                    Mappa del percorso
                  </h4>
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50 p-8 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <FaMap className="text-7xl text-clu-accent/40 mb-4" />
                      <h5 className="text-lg font-bold text-gray-700 mb-2">
                        {activeGita.name}
                      </h5>
                      <p className="text-gray-500 text-sm mb-4 max-w-xs">
                        Visualizza il percorso completo su Wikiloc con altimetria, waypoint e dettagli.
                      </p>
                      <a
                        href={activeGita.wikiloc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#9fb53a] text-white font-bold rounded-xl shadow-md hover:bg-[#8da32f] transition-colors duration-300"
                      >
                        <FaExternalLinkAlt /> Apri su Wikiloc
                      </a>
                    </div>
                  </div>
                  <div className="mt-3 bg-blue-50 rounded-xl p-3 border border-blue-100">
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <FaMap className="text-clu-accent" />
                      Clicca sul pulsante per visualizzare la mappa interattiva, l'altimetria e tutti i dettagli del percorso su Wikiloc.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* SEZIONE CONSIGLI DI PREPARAZIONE */}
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
                <li>Controlla l'attrezzatura e lo zaino prima di partire.</li>
                <li>Rispetta il passo della guida e segui le indicazioni durante il percorso.</li>
                <li>Porta con te un cambio asciutto da lasciare in auto (se disponibile).</li>
                <li>In caso di gite lunghe, parti presto e tieni conto del tempo di percorrenza.</li>
              </ul>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Gite;