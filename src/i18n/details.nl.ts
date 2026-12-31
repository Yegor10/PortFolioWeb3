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
    sauveterre: {
      parts: ['Vijf modellen: een tourbillon, een automaat, een rechthoekig handopwindhorloge, een maanfase en een chronograaf', 'De horloges zijn in millimeters gebouwd in Sculta, met berekende tanden en asafstanden', 'Het tikken wordt in de browser opgewekt, zonder geluidsbestanden', 'Zonder 3D staat er een foto, en kiezen en reserveren blijven werken'],
      checked: 'Alle vijf horloges zijn in de browser geopend op laptop- en telefoonformaat, zonder consolefouten of horizontaal scrollen, en een testreservering verstuurde niets. Demo: het huis is fictief en er wordt niets afgeschreven.',
    },
    'shio-en-klei': {
      parts: ['Homepage in 3D en lichte pagina’s voor menu, reserveren, afhalen, over ons en contact', 'Nederlands en Engels, avond en daglicht: de zaal heeft voor elk eigen licht', 'Bij elk gerecht op de kaart staan de allergenen', 'Werkt ook zonder 3D, en een rustige modus beperkt de beweging'],
      checked: 'Reserveren en bestellen zijn in de browser gecontroleerd op laptopformaat. De site opent alleen op een computer; op een telefoon staat een korte melding. Demo: de bar is fictief en er wordt niets verstuurd.',
    },
    violette: {
      parts: ['Homepage, collectie met filters in de adresbalk, productpagina en winkelwagen', 'Cadeauverpakking, twee gratis proefjes en een kortingscode', 'Zonder WebGL 2 staan er beelden, en een rustige modus beperkt de beweging', 'Geen bouwstap, lettertypen en bibliotheken komen van de site zelf'],
      checked: 'Browsercontroles in 18 scenario’s slagen. Demo: het huis is fictief en er wordt niets afgeschreven.',
    },
    'aurora-post': {
    parts: ['Dorp, postkantoor, werkplaats en plein worden met scripts in Blender gebouwd, het licht is gebakken in Cycles', 'Vier zegels geven vier soorten noorderlicht en verschillen in reliëf, niet alleen in kleur', 'Werkt zonder 3D: stilstaande beelden vervangen het, en bij databesparing wordt 3D niet geladen', 'Houdt rekening met minder beweging, met een eigen knop op de pagina'],
    checked: '63 unittests slagen.',
  },
  'paw-and-meadow': {
    parts: ['Homepage, catalogus met filters in de adresbalk, productpagina’s, huisdierprofielen en afrekenen', 'Voercalculator: gram per dag, kosten per dag en hoe lang een verpakking meegaat', 'Nagebootste betaling die alleen testkaarten accepteert; er wordt niets verzonden', 'Zonder WebGL staan er beelden in plaats van 3D, en minder beweging wordt gerespecteerd'],
    checked: '264 geautomatiseerde tests slagen. Demo: producten, reviews en beoordelingen zijn fictief.',
  },
  barbershop: {
      parts: [
        '‘Elke barbier’ kiest wie die dag de minste afspraken heeft',
        'Personeel verzet afspraken, voegt klanten zonder afspraak toe en zoekt klanten op',
        'Vier tondeuses, opgebouwd in code: scrollen haalt ze uit elkaar en in de fade-bouwer knippen ze 3D-haar',
      ],
      checked: 'Elke tijd wordt op het moment van boeken opnieuw gecontroleerd. Gegevens blijven in de browser van de bezoeker.',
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
