import type { Details } from './details.en.ts';

export const detailsNl: Details = {
  open: 'Wat erin zit',
  checked: 'Gecontroleerd',
  items: {
    werkbank: {
      parts: [
        'Een ingerichte werkplaats bij daglicht of avondlicht; de duimstokken op tafel bepalen de maat, met muis, vinger of toetsenbord',
        'De doorbuiging van het blad wordt berekend uit overspanning, dikte en houtsoort, met de dikte die het probleem oplost',
        'Prijs inclusief btw, zitplaatsen, gewicht en houtvolume, plus een werkbon met maattekeningen en zaaglijst op één A4',
        'De houtnerf is een shader die elk onderdeel uit één virtuele stam zaagt, en het hele ontwerp past in een deelbare link',
      ],
      checked: '17 tests, waarvan één 3.888 combinaties doorloopt. Bekeken in een browser op computer en telefoon.',
    },
    rooster: {
      parts: [
        'De planner draait in een Web Worker en probeert 160.000 zetten in ongeveer een seconde; daarna laat de pagina zien hoe hij de week vond',
        'Regels voor rol, beschikbaarheid, rust tussen dagen, maximale uren en personeel onder de 18, elk met een leesbare reden',
        'Bij ziekte kost elke dienst die van persoon wisselt punten, zodat de rest van de week blijft staan, en pijlen tonen wat er verschoof',
        'Slepen, ongedaan maken, een CSV van de week en een agendabestand per persoon',
      ],
      checked: '18 tests. Voor 25 kleine willekeurige weken is het resultaat gelijk aan dat van volledig doorzoeken; in 36 van de 36 ziektegevallen blijft geen dienst open.',
    },
    balie: {
      parts: [
        'Markdown-documenten worden per kop gesplitst en doorzocht met SQLite FTS5, in het Engels en Nederlands',
        'Twee manieren van antwoorden: de ene citeert de documenten zonder API-sleutel, de andere laat Claude het antwoord schrijven met bronnen',
        'Staat het antwoord er niet in, dan laat de bezoeker gegevens achter en kan de winkel een Telegram-bericht krijgen',
        'De eigenaar ziet wie er wacht en welke vragen de documenten nog niet beantwoorden',
      ],
      checked: '25 tests. Zoeken vindt de juiste passage voor 28 van de 28 voorbeeldvragen en wijst 8 van de 8 vragen buiten de documenten af. Het Claude-deel is getest met een vervanger, nog niet met de echte API.',
    },
    clientparser: {
      parts: [
        'Bedrijven in 149 categorieën komen uit OpenStreetMap, Google Places en Overture en verschijnen zodra ze gevonden zijn',
        'Per lead een webrapport of PDF, een screenshot met aantekeningen, een video-audit en een demosite gemaakt met AI',
        'De deal loopt op dezelfde plek door: offerte, contract met elektronische handtekening en factuur',
        'Chrome-extensie met zijpaneel, interface in het Engels, Oekraïens en Russisch, betalen met Stripe, Telegram Stars en CryptoBot',
      ],
      checked: 'De backend heeft 3.149 testfuncties in 233 bestanden.',
    },
    mykyivbot: {
      parts: [
        'Alarmen worden elke 30 seconden gecontroleerd en het uitvalschema elke 15 minuten',
        'Nieuws van de openbare pagina’s van 50 kanalen, zonder dubbele berichten op basis van tekst en foto',
        'Stroomuitval per adres: Playwright opent de site van de leverancier en de bot stuurt het schema als afbeelding',
        '3.118 parken en 5.216 restaurants in de database, en metroroutes via een zoekalgoritme op een graaf',
        'Beheerpaneel met CSRF-bescherming, ondertekende sessies, een limiet op inlogpogingen en een auditlog',
      ],
      checked: 'Vijf openbare gidsen beschrijven elke functie, de bronnen en de beperkingen.',
    },
    barbershop: {
      parts: [
        '‘Elke barbier’ kiest wie die dag de minste afspraken heeft',
        'Personeel verzet afspraken, voegt klanten zonder afspraak toe en zoekt klanten op',
        'Een 3D-tondeuse op de achtergrond, met een CSS-versie voor apparaten zonder WebGL',
      ],
      checked: 'Elke tijd wordt op het moment van boeken opnieuw gecontroleerd. Gegevens blijven in de browser van de bezoeker.',
    },
    penify: {
      parts: [
        'Vindt de pagina, de vouw, de marges en de lijnen op een foto van een echt schrift',
        'Bedieningspaneel als Telegram Mini App naast de chat',
        'Abonnementen en terugbetalingen in Telegram Stars, verwijzingen en berichten aan alle gebruikers',
      ],
      checked: '87 automatische tests slagen.',
    },
    'stream-clipper': {
      parts: [
        'Lange transcripties gaan in overlappende vensters van 15 minuten naar de LLM en dubbele momenten worden samengevoegd',
        'Een ongeldig antwoord van het model gaat één keer terug met de foutmelding, zodat het verbeterd wordt',
        'Verticale clips van 1080x1920 met ondertitels die per woord meelopen',
      ],
      checked: '37 automatische tests slagen.',
    },
    studenthelper: {
      parts: [
        'De week, het huiswerk en de leslinks op één plek, in de browser en op Windows',
        'Synchronisatie met Google Classroom, met een eigen login per app',
        'Gemini legt een opdracht alleen uit als de leerling erom vraagt',
      ],
      checked: '27 automatische tests slagen. Het Windows-installatieprogramma bouw je met het meegeleverde script; er is geen kant-en-klare download.',
    },
    'brunch-club': {
      parts: [
        'Reserveringen worden op de server gecontroleerd en opgeslagen in PostgreSQL',
        'Tegen spam: een verborgen veld, een ondertekend formuliertoken en een limiet op aanvragen',
        'Beheerpagina, dagelijkse verwijdering van oude gegevens en een kaart die pas na toestemming laadt',
      ],
      checked: '78 automatische tests slagen. De openbare demo verwerkt geen reserveringen.',
    },
    zonnevliet: {
      parts: ['46 pagina’s: 18 hoofdpagina’s en 28 detailpagina’s', 'Een 3D-weergave van het park om een plek te kiezen', 'Boeken in drie stappen met een prijs die het seizoen volgt'],
      checked: 'Typecontrole en productiebuild slagen. Concept, niet in opdracht van de camping.',
    },
    raaijmakers: {
      parts: ['Bestelformulier in vier stappen dat op het eerste scherm begint', 'Een 3D-scène met een tractor in Three.js'],
      checked: 'Demo: bestellingen gaan niet naar het bedrijf.',
    },
    klinket: {
      parts: ['Aanvraag in vijf stappen die een zaal voorstelt bij de groepsgrootte', 'Seizoenskalender met activiteiten per maand'],
      checked: 'Demo: de locatie behandelt deze aanvragen niet.',
    },
    tresonie: {
      parts: ['Afhaaltijden volgen de openingstijden in Amsterdamse tijd, waar de klant ook is', 'De server controleert producten en afhaaltijd opnieuw voordat een bestelling wordt aangenomen'],
      checked: 'Demo: de winkel behandelt deze bestellingen niet.',
    },
  },
};
