import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBookOpen,
  FaMountain,
  FaCross,
  FaFeatherAlt,
  FaQuoteLeft,
  FaUser,
  FaFilePdf,
  FaDownload,
  FaSpinner,
} from "react-icons/fa";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts.js";

pdfMake.vfs = pdfFonts;

const Letture = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  // Testi delle letture (uguali a prima)
  const readingTexts = [
    {
      title: "La realtà come provocazione e stupore",
      author: "Ispirato a Don Luigi Giussani",
      content: `La montagna, nel suo silenzio essenziale, educa l'uomo a guardare davvero. Don Luigi Giussani ha sempre richiamato il fatto che la realtà non va semplicemente attraversata, ma incontrata. Spesso viviamo distratti, immersi in ciò che dobbiamo fare, incapaci di lasciarci colpire da ciò che abbiamo davanti. Eppure la montagna, proprio perché è immensa e silenziosa, interrompe questa distrazione e costringe il cuore a risvegliarsi. Davanti a una cima, a un sentiero che sale, a una distesa di rocce o di boschi, l'uomo non può restare indifferente: qualcosa lo provoca, lo chiama, gli chiede attenzione.

"Il silenzio, in questo senso, non è vuoto. È la condizione perché le cose possano tornare a parlare."

Quando tutto tace, si percepisce il respiro, il passo, la luce che cambia sulle pareti della montagna, il vento che attraversa le valli. Allora ci si accorge che la realtà è più grande di quanto si pensasse. Giussani aiutava a comprendere che il primo atteggiamento umano davanti al reale è lo stupore, cioè il riconoscimento che ciò che abbiamo davanti non è scontato. La montagna, con la sua presenza ferma e maestosa, restituisce proprio questo: la sorpresa di esistere davanti a qualcosa che non abbiamo costruito noi e che non possiamo ridurre ai nostri schemi.

In quel silenzio nasce anche la domanda più profonda. L'uomo desidera la bellezza, il compimento, la pienezza. La montagna non risponde direttamente a questa sete, ma la rende più vera, più evidente. Guardando l'altezza di una cima si comprende che il cuore umano è fatto per qualcosa di più grande del possesso immediato o della soddisfazione momentanea. La realtà, se accolta senza difese, diventa provocazione: chiede di essere guardata, amata, interrogata.

Per questo la montagna è un luogo educativo. Insegna che non si vive davvero soltanto accumulando esperienze, ma lasciandosi toccare dal reale. E quando questo accade, il silenzio non fa più paura: diventa lo spazio in cui la realtà riacquista il suo volto e l'uomo ritrova il proprio. In montagna, allora, il primo gesto non è parlare, ma stupirsi. Ed è proprio da quello stupore che può cominciare un rapporto nuovo con il mondo e con se stessi.`,
    },
    {
      title: "La salita come immagine della vita",
      author: "Ispirato a San Pier Giorgio Frassati",
      content: `La montagna, per Pier Giorgio Frassati, non era soltanto un luogo di sport o di avventura, ma una vera scuola dell'anima. Nelle sue parole e nel suo modo di vivere emerge l'idea che salire non significhi soltanto conquistare una vetta, ma educarsi a desiderare qualcosa di più alto. Frassati amava profondamente i monti e vedeva in essi una bellezza capace di mettere il cuore in movimento, fino a far nascere il desiderio di contemplare la grandezza del Creatore. Le testimonianze sulla sua spiritualità confermano che l'esperienza della montagna era per lui strettamente legata alla vita interiore e alla preghiera.

"Ogni salita, però, chiede fatica. E proprio qui la montagna diventa una metafora limpida della vita."

Non esistono cime raggiunte senza cammino, senza pazienza, senza resistenza nei momenti difficili. Frassati comprendeva che il valore di un'impresa non sta soltanto nell'arrivo, ma nel modo in cui si affronta il percorso. Le sue escursioni, spesso impegnative, mostrano una passione concreta per l'alta quota e una familiarità con la sfida, vissuta non come ostacolo inutile ma come occasione di crescita.

La fatica, allora, non è qualcosa da evitare a tutti i costi. È piuttosto ciò che purifica il desiderio e rende l'uomo più vero. In montagna non si può barare: ogni passo va compiuto con attenzione, ogni sforzo ha un peso reale, ogni errore si avverte subito. Per questo la salita insegna a non vivere di illusioni. Chi sale capisce che non basta volere una meta: bisogna anche sapersi mettere in cammino, accettando che il tempo e la costanza facciano la loro parte.

Il motto "Verso l'alto", associato alla figura di Frassati, esprime bene questa tensione. Andare verso l'alto non significa fuggire dalla realtà, ma attraversarla con più libertà, più fedeltà e più coraggio. La montagna educa a guardare oltre il proprio limite senza negarlo, a riconoscere che il vero compimento non è nell'immediato risultato, ma nella trasformazione che il cammino opera dentro di noi. Per Frassati, salire era un modo di vivere con il cuore aperto, pronto a donarsi, a servire, a cercare Dio con tutto se stesso.`,
    },
    {
      title: "La montagna e il mistero della creazione",
      author: "Ispirato a San Giovanni Paolo II",
      content: `Davanti alla montagna l'uomo ritrova, quasi senza accorgersene, il senso del mistero. Giovanni Paolo II ha spesso mostrato una profonda sensibilità per il creato, visto non come semplice scenario, ma come segno di una presenza più grande. La montagna, con la sua maestà silenziosa, rende evidente questa esperienza: non siamo davanti a qualcosa che possiamo possedere del tutto, ma davanti a una realtà che ci supera e ci invita alla contemplazione.

"La montagna, allora, non è soltanto luogo di ascesa fisica, ma spazio spirituale in cui il cuore si fa più umile e più grande insieme."

Il panorama montano ha una forza particolare proprio perché unisce bellezza e limite. Da un lato apre lo sguardo, dall'altro ricorda la nostra piccolezza. E questa piccolezza non è umiliazione. Al contrario, diventa il punto da cui nasce una comprensione più vera di noi stessi. L'uomo che riconosce di non essere il centro assoluto di tutto può finalmente aprirsi al dono, alla gratitudine, alla meraviglia. In questo senso la montagna educa a una libertà più profonda: libera dall'illusione del controllo totale e restituisce il gusto di stare dentro il mondo con rispetto.

Il silenzio delle alte quote favorisce questa esperienza. Quando ogni rumore artificiale si allontana, emergono la semplicità del vento, il ritmo del passo, la luce che cambia sulle rocce, la vastità del cielo. Tutto sembra parlare un linguaggio essenziale. Per Giovanni Paolo II, la bellezza del creato non trattiene l'uomo nella materia, ma lo orienta verso l'origine di quella bellezza. Chi contempla una cima o una valle immensa avverte che l'armonia della natura non può essere ridotta al caso o all'indifferenza. C'è un ordine, una bontà, una sapienza che invitano il cuore a sollevarsi.

La montagna diventa così una preghiera silenziosa. Non sempre servono parole per riconoscere che ciò che abbiamo davanti è un dono. A volte basta fermarsi, guardare e lasciarsi raggiungere da quella bellezza che non chiede di essere dominata, ma accolta. Ed è proprio in questo atteggiamento che l'uomo ritrova la possibilità di ringraziare. La gratitudine, infatti, nasce quando ci si accorge che la vita non è un possesso, ma un regalo ricevuto.`,
    },
    {
      title: "La montagna come incontro con sé stessi",
      author: "Ispirato a Reinhold Messner",
      content: `La montagna, per Reinhold Messner, è il luogo in cui cadono molte maschere. Lì restano essenziali il corpo, il respiro, il limite, la decisione. Non c'è spazio per l'apparenza, perché l'alta quota obbliga a misurarsi con ciò che si è davvero. La montagna non concede scorciatoie: chiede presenza, lucidità, responsabilità. Ed è proprio per questo che diventa una maestra severa ma preziosa, capace di riportare l'uomo alla verità di sé.

"La montagna insegna che conoscersi davvero richiede fatica, essenzialità e coraggio."

Nella vita quotidiana siamo spesso circondati da rumori, impegni e distrazioni. In montagna, invece, tutto si semplifica. Ogni passo ha un peso, ogni scelta può fare la differenza, ogni errore si avverte subito. Messner ha sempre interpretato questa esperienza come una prova di autenticità: chi sale non può fingere, perché la fatica smaschera le illusioni e costringe a fare i conti con la propria realtà interiore. Il sentiero diventa allora una forma di conoscenza, non solo del paesaggio ma anche di se stessi.

La montagna insegna anche la libertà. Non una libertà intesa come assenza di limiti, ma come capacità di affrontarli con coraggio. Chi sale una parete o percorre un lungo itinerario comprende che la libertà nasce dalla responsabilità, dalla disciplina, dalla consapevolezza dei propri mezzi. In questo senso, la montagna non è il contrario della fatica: è il luogo in cui la fatica diventa rivelazione. Ogni sforzo compiuto con serietà porta l'uomo a conoscere meglio i propri limiti e, insieme, le proprie risorse.

Per Messner, la vetta non è soltanto un punto geografico da raggiungere. È il segno di un cammino che cambia interiormente chi lo percorre. Quando si arriva in cima, ciò che conta non è solo il panorama davanti agli occhi, ma la trasformazione avvenuta dentro. La montagna restituisce un silenzio particolare: non un vuoto, ma una presenza calma che accompagna anche dopo la discesa. È un silenzio che rimane addosso, come una memoria viva.

In fondo, la montagna insegna che conoscersi davvero richiede fatica, essenzialità e coraggio. E proprio in questo incontro con il limite l'uomo scopre una forma più matura di libertà, più sobria e più vera.`,
    },
  ];

  // Componente per visualizzazione (JSX) - invariato
  const readings = [
    {
      title: "La realtà come provocazione e stupore",
      author: "Ispirato a Don Luigi Giussani",
      icon: FaCross,
      color: "from-blue-500 to-indigo-600",
      text: (
        <>
          <p className="text-justify">
            La montagna, nel suo silenzio essenziale, educa l'uomo a guardare davvero. 
            Don Luigi Giussani ha sempre richiamato il fatto che la realtà non va semplicemente 
            attraversata, ma incontrata. Spesso viviamo distratti, immersi in ciò che dobbiamo fare, 
            incapaci di lasciarci colpire da ciò che abbiamo davanti. Eppure la montagna, proprio 
            perché è immensa e silenziosa, interrompe questa distrazione e costringe il cuore a 
            risvegliarsi. Davanti a una cima, a un sentiero che sale, a una distesa di rocce o di boschi, 
            l'uomo non può restare indifferente: qualcosa lo provoca, lo chiama, gli chiede attenzione.
          </p>
          <div className="my-4 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-400">
            <FaQuoteLeft className="text-blue-400 text-2xl mb-2" />
            <p className="italic text-gray-700 text-justify">
              «Il silenzio, in questo senso, non è vuoto. È la condizione perché le cose possano tornare a parlare.»
            </p>
          </div>
          <p className="text-justify">
            Quando tutto tace, si percepisce il respiro, il passo, la luce che cambia sulle pareti della montagna, 
            il vento che attraversa le valli. Allora ci si accorge che la realtà è più grande di quanto si pensasse. 
            Giussani aiutava a comprendere che il primo atteggiamento umano davanti al reale è lo stupore, cioè il 
            riconoscimento che ciò che abbiamo davanti non è scontato. La montagna, con la sua presenza ferma e 
            maestosa, restituisce proprio questo: la sorpresa di esistere davanti a qualcosa che non abbiamo 
            costruito noi e che non possiamo ridurre ai nostri schemi.
          </p>
          <p className="mt-4 text-justify">
            In quel silenzio nasce anche la domanda più profonda. L'uomo desidera la bellezza, il compimento, 
            la pienezza. La montagna non risponde direttamente a questa sete, ma la rende più vera, più evidente. 
            Guardando l'altezza di una cima si comprende che il cuore umano è fatto per qualcosa di più grande 
            del possesso immediato o della soddisfazione momentanea. La realtà, se accolta senza difese, diventa 
            provocazione: chiede di essere guardata, amata, interrogata.
          </p>
          <p className="mt-4 text-justify">
            Per questo la montagna è un luogo educativo. Insegna che non si vive davvero soltanto accumulando 
            esperienze, ma lasciandosi toccare dal reale. E quando questo accade, il silenzio non fa più paura: 
            diventa lo spazio in cui la realtà riacquista il suo volto e l'uomo ritrova il proprio. In montagna, 
            allora, il primo gesto non è parlare, ma stupirsi. Ed è proprio da quello stupore che può cominciare 
            un rapporto nuovo con il mondo e con se stessi.
          </p>
        </>
      ),
    },
    {
      title: "La salita come immagine della vita",
      author: "Ispirato a San Pier Giorgio Frassati",
      icon: FaUser,
      color: "from-green-500 to-emerald-600",
      text: (
        <>
          <p className="text-justify">
            La montagna, per Pier Giorgio Frassati, non era soltanto un luogo di sport o di avventura, 
            ma una vera scuola dell'anima. Nelle sue parole e nel suo modo di vivere emerge l'idea che 
            salire non significhi soltanto conquistare una vetta, ma educarsi a desiderare qualcosa di 
            più alto. Frassati amava profondamente i monti e vedeva in essi una bellezza capace di mettere 
            il cuore in movimento, fino a far nascere il desiderio di contemplare la grandezza del Creatore. 
            Le testimonianze sulla sua spiritualità confermano che l'esperienza della montagna era per lui 
            strettamente legata alla vita interiore e alla preghiera.
          </p>
          <div className="my-4 p-4 bg-green-50 rounded-xl border-l-4 border-green-400">
            <FaQuoteLeft className="text-green-400 text-2xl mb-2" />
            <p className="italic text-gray-700 text-justify">
              «Ogni salita, però, chiede fatica. E proprio qui la montagna diventa una metafora limpida della vita.»
            </p>
          </div>
          <p className="text-justify">
            Non esistono cime raggiunte senza cammino, senza pazienza, senza resistenza nei momenti difficili. 
            Frassati comprendeva che il valore di un'impresa non sta soltanto nell'arrivo, ma nel modo in cui si 
            affronta il percorso. Le sue escursioni, spesso impegnative, mostrano una passione concreta per 
            l'alta quota e una familiarità con la sfida, vissuta non come ostacolo inutile ma come occasione di crescita.
          </p>
          <p className="mt-4 text-justify">
            La fatica, allora, non è qualcosa da evitare a tutti i costi. È piuttosto ciò che purifica il desiderio 
            e rende l'uomo più vero. In montagna non si può barare: ogni passo va compiuto con attenzione, ogni 
            sforzo ha un peso reale, ogni errore si avverte subito. Per questo la salita insegna a non vivere di 
            illusioni. Chi sale capisce che non basta volere una meta: bisogna anche sapersi mettere in cammino, 
            accettando che il tempo e la costanza facciano la loro parte.
          </p>
          <p className="mt-4 text-justify">
            Il motto "Verso l'alto", associato alla figura di Frassati, esprime bene questa tensione. Andare verso 
            l'alto non significa fuggire dalla realtà, ma attraversarla con più libertà, più fedeltà e più coraggio. 
            La montagna educa a guardare oltre il proprio limite senza negarlo, a riconoscere che il vero compimento 
            non è nell'immediato risultato, ma nella trasformazione che il cammino opera dentro di noi. Per Frassati, 
            salire era un modo di vivere con il cuore aperto, pronto a donarsi, a servire, a cercare Dio con tutto se stesso.
          </p>
        </>
      ),
    },
    {
      title: "La montagna e il mistero della creazione",
      author: "Ispirato a San Giovanni Paolo II",
      icon: FaFeatherAlt,
      color: "from-purple-500 to-pink-600",
      text: (
        <>
          <p className="text-justify">
            Davanti alla montagna l'uomo ritrova, quasi senza accorgersene, il senso del mistero. Giovanni Paolo II 
            ha spesso mostrato una profonda sensibilità per il creato, visto non come semplice scenario, ma come segno 
            di una presenza più grande. La montagna, con la sua maestà silenziosa, rende evidente questa esperienza: 
            non siamo davanti a qualcosa che possiamo possedere del tutto, ma davanti a una realtà che ci supera e ci 
            invita alla contemplazione.
          </p>
          <div className="my-4 p-4 bg-purple-50 rounded-xl border-l-4 border-purple-400">
            <FaQuoteLeft className="text-purple-400 text-2xl mb-2" />
            <p className="italic text-gray-700 text-justify">
              «La montagna, allora, non è soltanto luogo di ascesa fisica, ma spazio spirituale in cui il cuore si fa più umile e più grande insieme.»
            </p>
          </div>
          <p className="text-justify">
            Il panorama montano ha una forza particolare proprio perché unisce bellezza e limite. Da un lato apre 
            lo sguardo, dall'altro ricorda la nostra piccolezza. E questa piccolezza non è umiliazione. Al contrario, 
            diventa il punto da cui nasce una comprensione più vera di noi stessi. L'uomo che riconosce di non essere 
            il centro assoluto di tutto può finalmente aprirsi al dono, alla gratitudine, alla meraviglia. In questo 
            senso la montagna educa a una libertà più profonda: libera dall'illusione del controllo totale e restituisce 
            il gusto di stare dentro il mondo con rispetto.
          </p>
          <p className="mt-4 text-justify">
            Il silenzio delle alte quote favorisce questa esperienza. Quando ogni rumore artificiale si allontana, 
            emergono la semplicità del vento, il ritmo del passo, la luce che cambia sulle rocce, la vastità del cielo. 
            Tutto sembra parlare un linguaggio essenziale. Per Giovanni Paolo II, la bellezza del creato non trattiene 
            l'uomo nella materia, ma lo orienta verso l'origine di quella bellezza. Chi contempla una cima o una valle 
            immensa avverte che l'armonia della natura non può essere ridotta al caso o all'indifferenza. C'è un ordine, 
            una bontà, una sapienza che invitano il cuore a sollevarsi.
          </p>
          <p className="mt-4 text-justify">
            La montagna diventa così una preghiera silenziosa. Non sempre servono parole per riconoscere che ciò che 
            abbiamo davanti è un dono. A volte basta fermarsi, guardare e lasciarsi raggiungere da quella bellezza che 
            non chiede di essere dominata, ma accolta. Ed è proprio in questo atteggiamento che l'uomo ritrova la 
            possibilità di ringraziare. La gratitudine, infatti, nasce quando ci si accorge che la vita non è un possesso, 
            ma un regalo ricevuto.
          </p>
        </>
      ),
    },
    {
      title: "La montagna come incontro con sé stessi",
      author: "Ispirato a Reinhold Messner",
      icon: FaMountain,
      color: "from-orange-500 to-red-600",
      text: (
        <>
          <p className="text-justify">
            La montagna, per Reinhold Messner, è il luogo in cui cadono molte maschere. Lì restano essenziali il corpo, 
            il respiro, il limite, la decisione. Non c'è spazio per l'apparenza, perché l'alta quota obbliga a misurarsi 
            con ciò che si è davvero. La montagna non concede scorciatoie: chiede presenza, lucidità, responsabilità. 
            Ed è proprio per questo che diventa una maestra severa ma preziosa, capace di riportare l'uomo alla verità di sé.
          </p>
          <div className="my-4 p-4 bg-orange-50 rounded-xl border-l-4 border-orange-400">
            <FaQuoteLeft className="text-orange-400 text-2xl mb-2" />
            <p className="italic text-gray-700 text-justify">
              «La montagna insegna che conoscersi davvero richiede fatica, essenzialità e coraggio.»
            </p>
          </div>
          <p className="text-justify">
            Nella vita quotidiana siamo spesso circondati da rumori, impegni e distrazioni. In montagna, invece, tutto 
            si semplifica. Ogni passo ha un peso, ogni scelta può fare la differenza, ogni errore si avverte subito. 
            Messner ha sempre interpretato questa esperienza come una prova di autenticità: chi sale non può fingere, 
            perché la fatica smaschera le illusioni e costringe a fare i conti con la propria realtà interiore. Il 
            sentiero diventa allora una forma di conoscenza, non solo del paesaggio ma anche di se stessi.
          </p>
          <p className="mt-4 text-justify">
            La montagna insegna anche la libertà. Non una libertà intesa come assenza di limiti, ma come capacità di 
            affrontarli con coraggio. Chi sale una parete o percorre un lungo itinerario comprende che la libertà nasce 
            dalla responsabilità, dalla disciplina, dalla consapevolezza dei propri mezzi. In questo senso, la montagna 
            non è il contrario della fatica: è il luogo in cui la fatica diventa rivelazione. Ogni sforzo compiuto con 
            serietà porta l'uomo a conoscere meglio i propri limiti e, insieme, le proprie risorse.
          </p>
          <p className="mt-4 text-justify">
            Per Messner, la vetta non è soltanto un punto geografico da raggiungere. È il segno di un cammino che cambia 
            interiormente chi lo percorre. Quando si arriva in cima, ciò che conta non è solo il panorama davanti agli occhi, 
            ma la trasformazione avvenuta dentro. La montagna restituisce un silenzio particolare: non un vuoto, ma una 
            presenza calma che accompagna anche dopo la discesa. È un silenzio che rimane addosso, come una memoria viva.
          </p>
          <p className="mt-4 text-justify">
            In fondo, la montagna insegna che conoscersi davvero richiede fatica, essenzialità e coraggio. E proprio in 
            questo incontro con il limite l'uomo scopre una forma più matura di libertà, più sobria e più vera.
          </p>
        </>
      ),
    },
  ];

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const activeReading = readings[activeTab];

  // -------- GENERAZIONE PDF CON PDFMAKE --------
  const handleDownloadPDF = () => {
    setIsDownloading(true);

    try {
      // Funzione per parsare il contenuto di una lettura
      const parseReadingContent = (content) => {
        const paragraphs = content.split('\n\n');
        const elements = [];
        paragraphs.forEach((p) => {
          const trimmed = p.trim();
          if (!trimmed) return;
          const isQuote = trimmed.startsWith('"') && trimmed.endsWith('"');
          if (isQuote) {
            elements.push({
              text: trimmed,
              italics: true,
              color: '#4a7c8c',
              margin: [30, 5, 10, 5],
              alignment: 'justify',
            });
          } else {
            elements.push({
              text: trimmed,
              alignment: 'justify',
              margin: [0, 5, 0, 5],
            });
          }
        });
        return elements;
      };

      // Costruzione del contenuto del PDF
      const docContent = [
        // ========== COPERTINA ==========
        {
          text: 'Letture',
          style: 'coverTitle',
          alignment: 'center',
          margin: [0, 80, 0, 10],
        },
        {
          text: 'Sestriere 2026',
          style: 'coverSubtitle',
          alignment: 'center',
          margin: [0, 0, 0, 15],
        },
        {
          text: 'Vacanzina CLU',
          style: 'coverSubtitle2',
          alignment: 'center',
          margin: [0, 0, 0, 50],
        },
        {
          text: 'Quattro riflessioni sulla montagna e il silenzio',
          style: 'coverDescription',
          alignment: 'center',
          margin: [0, 0, 0, 20],
        },
        {
          text: 'ispirate a grandi maestri della fede e dell\'alpinismo',
          style: 'coverDescription',
          alignment: 'center',
          margin: [0, 0, 0, 60],
        },
        {
          text: '—',
          alignment: 'center',
          color: '#60a5fa',
          fontSize: 20,
          margin: [0, 0, 0, 30],
        },
        // Linea decorativa
        {
          canvas: [
            {
              type: 'line',
              x1: 120,
              y1: 0,
              x2: 480,
              y2: 0,
              lineWidth: 2,
              color: '#60a5fa',
            },
          ],
          margin: [0, 0, 0, 30],
        },
        {
          text: `© ${new Date().getFullYear()} CLU Sestriere`,
          alignment: 'center',
          fontSize: 10,
          color: '#9ca3af',
          margin: [0, 0, 0, 5],
        },
        {
          text: 'www.sestriere2026.it',
          alignment: 'center',
          fontSize: 10,
          color: '#9ca3af',
        },

        // ========== PAGINA INTRODUZIONE SUL SILENZIO ==========
        {
          text: 'Il silenzio che educa',
          style: 'sectionTitle',
          alignment: 'center',
          margin: [0, 40, 0, 15],
          pageBreak: 'before',
        },
        {
          text: 'Nel movimento di Comunione e Liberazione, il silenzio non è solo una pausa, ma uno strumento educativo per guardare, desiderare e riconoscere la presenza del Mistero.',
          alignment: 'justify',
          margin: [0, 0, 0, 20],
          fontSize: 11,
        },

        // Citazione Giussani
        {
          text: '"Il silenzio durante la gita non è una regola formale, ma un invito a fare un\'esperienza più densa: godere della bellezza, legarsi ai compagni e ricordarsi che c\'è un significato più grande dietro le cose che guardiamo."',
          italics: true,
          color: '#4a7c8c',
          alignment: 'justify',
          margin: [30, 10, 30, 5],
          fontSize: 12,
        },
        {
          text: '— don Luigi Giussani',
          alignment: 'right',
          color: '#4a7c8c',
          margin: [0, 0, 30, 20],
          fontSize: 11,
        },

        // Le tre card del silenzio
        {
          text: 'Imparare a guardare',
          style: 'cardTitle',
          margin: [0, 15, 0, 5],
        },
        {
          text: 'Chi non parla guarda. Il silenzio blocca la dispersione e costringe a farsi colpire dai dettagli del paesaggio, scoprendo che la realtà non è uno sfondo muto, ma un segno.',
          alignment: 'justify',
          margin: [0, 0, 0, 12],
          fontSize: 11,
        },

        {
          text: 'La meta, la fatica, la compagnia',
          style: 'cardTitle',
          margin: [0, 10, 0, 5],
        },
        {
          text: 'Il silenzio aiuta a tenere lo sguardo sulla meta, ad accogliere la fatica come parte della conquista e a sperimentare una solidarietà profonda con chi condivide lo sforzo.',
          alignment: 'justify',
          margin: [0, 0, 0, 12],
          fontSize: 11,
        },

        {
          text: 'Il risveglio del Senso Religioso',
          style: 'cardTitle',
          margin: [0, 10, 0, 5],
        },
        {
          text: 'Davanti alla grandiosità della montagna, lo stupore emerge. Il silenzio crea lo spazio interiore per ascoltare quel richiamo verso l\'Infinito, verso il Mistero.',
          alignment: 'justify',
          margin: [0, 0, 0, 20],
          fontSize: 11,
        },

        {
          text: '"Il silenzio crea lo spazio interiore affinché lo stupore, quello che Giussani definisce "Senso Religioso", possa emergere, essere ascoltato e riconosciuto, senza essere soffocato dalla distrazione."',
          italics: true,
          color: '#4a7c8c',
          alignment: 'justify',
          margin: [30, 10, 30, 5],
          fontSize: 11,
        },
        {
          text: 'Camminare in silenzio è già pregare',
          alignment: 'center',
          color: '#1e3a8a',
          margin: [0, 10, 0, 20],
          fontSize: 13,
          bold: true,
        },

        // ========== LETTURE ==========
        // (ogni lettura inizia con pageBreak)
        ...readingTexts.flatMap((reading, index) => {
          const parsed = parseReadingContent(reading.content);
          return [
            {
              text: `${index + 1}. ${reading.title}`,
              style: 'readingTitle',
              alignment: 'left',
              margin: [0, 30, 0, 5],
              pageBreak: index > 0 ? 'before' : 'before',
            },
            {
              text: reading.author,
              style: 'readingAuthor',
              alignment: 'left',
              margin: [0, 0, 0, 15],
            },
            ...parsed,
          ];
        }),

        // ========== PAGINA FINALE ==========
        {
          text: '—',
          alignment: 'center',
          color: '#60a5fa',
          fontSize: 20,
          margin: [0, 50, 0, 20],
          pageBreak: 'before',
        },
        {
          text: '«La montagna è un grande libro aperto: chi sa leggere, vi trova scritto il nome di Dio.»',
          style: 'finalQuote',
          alignment: 'center',
          margin: [0, 20, 0, 10],
        },
        {
          text: '— Tradizione alpina',
          alignment: 'center',
          color: '#6b7280',
          fontSize: 11,
          margin: [0, 0, 0, 30],
        },
        {
          text: `Grazie per aver letto. Buon cammino!`,
          alignment: 'center',
          fontSize: 14,
          color: '#1e3a8a',
          margin: [0, 20, 0, 10],
        },
        {
          text: `© ${new Date().getFullYear()} CLU Sestriere — www.sestriere2026.it`,
          alignment: 'center',
          fontSize: 10,
          color: '#9ca3af',
          margin: [0, 20, 0, 0],
        },
      ];

      // Definizione degli stili
      const docDefinition = {
        pageSize: 'A4',
        pageMargins: [50, 60, 50, 60],
        content: docContent,
        styles: {
          coverTitle: {
            fontSize: 32,
            bold: true,
            color: '#1e3a8a',
          },
          coverSubtitle: {
            fontSize: 22,
            color: '#1e3a8a',
            bold: true,
          },
          coverSubtitle2: {
            fontSize: 16,
            color: '#6b7280',
          },
          coverDescription: {
            fontSize: 13,
            color: '#4b5563',
          },
          sectionTitle: {
            fontSize: 20,
            bold: true,
            color: '#1e3a8a',
          },
          cardTitle: {
            fontSize: 13,
            bold: true,
            color: '#1e3a8a',
          },
          readingTitle: {
            fontSize: 18,
            bold: true,
            color: '#1e3a8a',
          },
          readingAuthor: {
            fontSize: 12,
            italics: true,
            color: '#6b7280',
          },
          finalQuote: {
            fontSize: 16,
            italics: true,
            color: '#1e3a8a',
          },
        },
        // Footer con numero di pagina
        footer: (currentPage, pageCount) => {
          return {
            text: `${currentPage} / ${pageCount}`,
            alignment: 'center',
            fontSize: 9,
            color: '#d1d5db',
            margin: [0, 0, 0, 20],
          };
        },
        // Info sul documento
        info: {
          title: 'Letture - Sestriere 2026',
          author: 'CLU Sestriere',
          subject: 'Letture sulla montagna e il silenzio',
        },
      };

      // Genera e scarica il PDF
      pdfMake.createPdf(docDefinition).download('Letture_Sestriere_2026.pdf');
    } catch (error) {
      console.error('Errore durante la generazione del PDF:', error);
      alert('Si è verificato un errore durante la generazione del PDF. Riprova.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="w-full bg-white" id="Letture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeIn}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-clu-primary">
              Letture e riflessioni
            </h2>
            <p className="text-lg text-gray-600 font-light leading-relaxed mt-4 max-w-3xl mx-auto">
              Quattro spunti di riflessione per nutrire lo spirito durante la proposta del silenzio,
              ispirati a grandi maestri della montagna e della fede.
            </p>
          </div>

          {/* Pulsante Scarica PDF */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className={`flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-full shadow-lg hover:bg-red-700 transition-all duration-300 hover:scale-105 ${
                isDownloading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isDownloading ? (
                <>
                  <FaSpinner className="text-xl animate-spin" />
                  Generazione in corso...
                </>
              ) : (
                <>
                  <FaFilePdf className="text-xl" />
                  Scarica tutte le letture in PDF
                  <FaDownload className="text-sm ml-1" />
                </>
              )}
            </button>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {readings.map((reading, index) => {
              const isActive = activeTab === index;
              const Icon = reading.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-5 py-3 rounded-full font-semibold text-sm md:text-base transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? `bg-gradient-to-r ${reading.color} text-white shadow-lg scale-105`
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <Icon className="text-lg" />
                  <span className="hidden sm:inline">{reading.title}</span>
                  <span className="sm:hidden">Lettura {index + 1}</span>
                </button>
              );
            })}
          </div>

          {/* Contenuto lettura attiva */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100"
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${activeReading.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                >
                  <activeReading.icon className="text-2xl text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-clu-primary">
                    {activeReading.title}
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                    <FaBookOpen className="text-clu-accent" />
                    {activeReading.author}
                  </p>
                </div>
              </div>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
                {activeReading.text}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between items-center">
                <span className="text-sm text-gray-400">
                  Lettura {activeTab + 1} di {readings.length}
                </span>
                <div className="flex gap-2">
                  {readings.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        index === activeTab
                          ? `bg-gradient-to-r ${activeReading.color} w-6`
                          : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Citazione finale */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeIn}
            className="mt-12 text-center max-w-3xl mx-auto"
          >
            <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-clu-accent/20">
              <FaQuoteLeft className="text-3xl text-clu-accent mx-auto mb-3 opacity-60" />
              <p className="text-gray-700 italic text-lg">
                «La montagna è un grande libro aperto: chi sa leggere, vi trova scritto il nome di Dio.»
              </p>
              <p className="text-sm text-gray-400 mt-2">— Tradizione alpina</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Letture;