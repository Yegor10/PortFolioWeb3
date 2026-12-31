export interface Detail {
  parts: string[];
  checked: string;
}

const items = {
  werkbank: {
    parts: [
      'A furnished workshop room in daylight or evening light; the folding rules on the table set its size by mouse, touch or keyboard',
      'The sag of the top is calculated from span, thickness and wood, with the thickness that solves a problem',
      'Price with VAT, seats, weight and timber volume, plus a work order with dimensioned drawings and a cut list, printed on one A4',
      'Wood grain is a shader that cuts every part from one virtual trunk, and the whole design fits in a shareable link',
    ],
    checked: '17 tests, one of which walks through 3,888 combinations. Checked in a browser on desktop and phone.',
  },
  sauveterre: {
    parts: ['Five models: a tourbillon, an automatic, a rectangular hand-wound, a moon phase and a chronograph', 'Watches built in millimetres in Sculta, with calculated gear teeth and axis distances', 'The ticking is synthesized in the browser, with no sound files', 'Without 3D a still picture stands in, and choosing and reserving keep working'],
    checked: 'All five watches were opened in a browser at laptop and phone size with no console errors or sideways scroll, and a test reservation sent nothing. Demo: the house is fictional and nothing is charged.',
  },
  'shio-en-klei': {
    parts: ['A 3D home page plus light pages for the menu, booking, takeaway, about and contact', 'Dutch and English, evening and daylight: the room has its own light for each', 'Allergens are listed with every dish on the menu', 'Works without 3D, and a calm mode turns motion down'],
    checked: 'Booking and ordering were checked in the browser at laptop size. The site opens on a computer only; a phone shows a short note instead. Demo: the bar is fictional and nothing is sent.',
  },
  violette: {
    parts: ['Home, collection with filters in the address bar, product page and bag', 'Gift wrapping, two free vials and a promo code', 'Rendered stills stand in without WebGL 2, and a calm mode turns motion down', 'No build step, fonts and libraries are served from the site itself'],
    checked: 'Browser checks in 18 scenarios pass. Demo: the house is fictional and nothing is charged.',
  },
  'aurora-post': {
    parts: ['The village, post office, workshop and square are built in Blender by scripts, with light baked in Cycles', 'Four seals give four kinds of aurora and differ by relief, not only by colour', 'Works without 3D: still frames stand in, and 3D is not loaded when data saving is on', 'Reduced motion is respected, with its own button on the page'],
    checked: '63 unit tests pass.',
  },
  'paw-and-meadow': {
    parts: ['Home, catalog with filters in the address bar, product pages, pet profiles and checkout', 'Feeding calculator: grams per day, cost per day and how long a pack lasts', 'Simulated payment that accepts test cards only; nothing is sent anywhere', 'Still pictures stand in without WebGL, and reduced motion is respected'],
    checked: '264 automated tests pass. Demo: products, reviews and ratings are fictional.',
  },
  barbershop: {
    parts: [
      '“Any barber” picks the person with the lightest day',
      'Staff reschedule appointments, add walk-ins and look up clients',
      'Four clippers built in code: scrolling takes them apart, and in the fade builder they cut 3D hair',
    ],
    checked: 'Every slot is checked again at the moment of booking. Data stays in the visitor’s browser.',
  },
  'brunch-club': {
    parts: [
      'Reservations are validated on the server and stored in PostgreSQL',
      'Against spam: a hidden field, a signed form token and a request limit',
      'Admin page, daily deletion of old data and a map that loads only after consent',
    ],
    checked: '78 automated tests pass. The public demo does not process bookings.',
  },
  zonnevliet: {
    parts: [
      '46 pages in the site: 18 main pages and 28 detail pages',
      'A 3D park viewer for choosing a pitch',
      'Three-step booking with a price that follows the season',
    ],
    checked: 'Type check and production build pass. Concept, not commissioned by the campsite.',
  },
  raaijmakers: {
    parts: ['Four-step order form that starts on the first screen', 'A 3D tractor scene in Three.js'],
    checked: 'Demo: orders are not sent to the company.',
  },
  klinket: {
    parts: ['Five-step request form that suggests a room for the group size', 'Season calendar with activities per month'],
    checked: 'Demo: the venue does not handle these requests.',
  },
  tresonie: {
    parts: ['Pickup times follow the opening hours in Amsterdam time, wherever the customer is', 'The server checks products and pickup time again before accepting an order'],
    checked: 'Demo: the shop does not handle these orders.',
  },
} satisfies Record<string, Detail>;

export const detailsEn = {
  open: 'What is inside',
  checked: 'Checked',
  items: items as Record<keyof typeof items, Detail>,
};

export type Details = typeof detailsEn;
