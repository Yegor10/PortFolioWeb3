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
  rooster: {
    parts: [
      'The planner runs in a Web Worker and tries 160,000 moves in about a second; the page then replays how it found the week',
      'Rules for role, availability, rest between days, maximum hours and staff under 18, each with a readable reason',
      'Repair after illness adds a cost to every shift that changes hands, so the rest of the week stays put, and arrows show what moved',
      'Drag and drop, undo, a CSV of the week and a calendar file per person',
    ],
    checked: '18 tests. On 25 small random weeks the result equals an exhaustive search; 36 of 36 illness cases end with no open shift.',
  },
  balie: {
    parts: [
      'Markdown documents are split by heading and searched with SQLite FTS5 in English and Dutch',
      'Two engines: one quotes the documents and needs no key, the other lets Claude write the answer with citations',
      'When the documents have no answer, the visitor leaves contact details and the shop can get a Telegram message',
      'The owner sees who is waiting and which questions the documents do not cover yet',
    ],
    checked: '25 tests. Search finds the right passage for 28 of 28 sample questions and declines 8 of 8 outside the documents. The Claude engine is tested with a stand-in, not yet against the live API.',
  },
  clientparser: {
    parts: [
      'Businesses in 149 categories come from OpenStreetMap, Google Places and Overture and appear as they are found',
      'Each lead can get a web or PDF report, an annotated screenshot, a video audit and an AI-built demo site',
      'The deal continues in the same place: proposal, contract with electronic signature and invoice',
      'Chrome extension with a side panel, interface in English, Ukrainian and Russian, payments by Stripe, Telegram Stars and CryptoBot',
    ],
    checked: 'The backend has 3,149 test functions in 233 files.',
  },
  mykyivbot: {
    parts: [
      'Alerts are checked every 30 seconds and the outage schedule every 15 minutes',
      'News from the public pages of 50 channels, with duplicates removed by text and by photo',
      'Outage lookup by address: Playwright opens the supplier’s site and the bot sends the schedule as an image',
      '3,118 park and 5,216 restaurant records, and metro routes found with a graph search',
      'Admin panel with CSRF protection, signed sessions, a login limit and an audit log',
    ],
    checked: 'Five public guides describe every function, its sources and its limits.',
  },
  barbershop: {
    parts: [
      '“Any barber” picks the person with the lightest day',
      'Staff reschedule appointments, add walk-ins and look up clients',
      'A 3D clipper in the background, with a CSS version for devices without WebGL',
    ],
    checked: 'Every slot is checked again at the moment of booking. Data stays in the visitor’s browser.',
  },
  penify: {
    parts: [
      'Finds the page, fold, margins and ruling on a photo of a real notebook',
      'Control panel as a Telegram Mini App next to the chat',
      'Subscriptions and refunds in Telegram Stars, referrals and broadcasts',
    ],
    checked: '87 automated tests pass.',
  },
  'stream-clipper': {
    parts: [
      'Long transcripts go to the LLM in overlapping 15-minute windows, and duplicate moments are merged',
      'An invalid model answer is sent back once with the error, so it can be corrected',
      'Vertical 1080x1920 clips with subtitles timed to each word',
    ],
    checked: '37 automated tests pass.',
  },
  studenthelper: {
    parts: [
      'The week, homework diary and lesson links in one place, in the browser and on Windows',
      'Google Classroom sync, with each sign-in limited to its own app',
      'Gemini explains a task only when the student asks for it',
    ],
    checked: '27 automated tests pass. The Windows installer is built from the included script; there is no ready download.',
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
