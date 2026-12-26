export const hero = {
  // greeting: "Hi, I'm Maria.",
  title: 'Studentlaget Gjøvik',
  // highlight: 'actually make sense.',
  text: 'Et kristent fellesskap for studenter i Gjøvik, hvor du kan få nye venner, og lære å kjenne Jesus bedre sammen med andre.',
  primary: { label: 'Se hva vi gjør', href: '/arrangementer/' },
  secondary: { label: 'Om oss', href: '/om-oss/' },
  // facts: [
  //   { value: '10+', label: 'years in product design' },
  //   { value: '40+', label: 'products shipped' },
  //   { value: '12', label: 'design systems built' },
  // ],
};

export const work = {
  eyebrow: 'Selected work',
  title: 'Case studies',
  text: 'Lagsmøter er vårt primære arrangement, Opplegget er fort forkjellig fra gang til gang, men det er alltid Bibel, bønn og fellesskap. Sammen blir vi bedre kjent med hverandre og Gud.',
  /** How many featured case studies the homepage shows. */
  limit: 4,
  primary: { label: 'Alle arrangementer', href: '/arrangementer/' },
  secondary: { label: 'Legg til i egen kalender', href: 'https://calendar.google.com/calendar/u/2/r?cid=8ca329e8b390777dcfe78ea81abf354d0d529cf45d67f4c1b849257c8b19796d@group.calendar.google.com' },
};

export const services = {
  eyebrow: 'What I do',
  title: 'From fuzzy brief to shipped product',
  items: [
    {
      icon: 'lightbulb',
      title: 'Product strategy',
      text: 'Framing the real problem, mapping what users need first, and deciding what not to build.',
    },
    {
      icon: 'workflow',
      title: 'UX and flows',
      text: 'Research, journeys, and information architecture for workflows that carry real weight.',
    },
    {
      icon: 'layers',
      title: 'Design systems',
      text: 'Tokens, components, and documentation that keep a growing product coherent.',
    },
    {
      icon: 'pen-tool',
      title: 'Interface craft',
      text: 'High-fidelity UI, prototypes, and handoff details that survive contact with engineering.',
    },
  ],
};

export const testimonials = {
  eyebrow: 'Kind words',
  title: 'What teams say',
  items: [
    {
      quote:
        'Maria took a dashboard our users tolerated and made it the part of the product they open first. She asked the questions nobody else on the team was asking.',
      name: 'Daniel Brooks',
      role: 'Head of Product, Nextpoint',
    },
    {
      quote:
        'She has a rare way of making complicated systems feel calm. Our caseworkers stopped asking for training after the redesign shipped.',
      name: 'Priya Shah',
      role: 'Director of Operations, b.combs',
    },
    {
      quote:
        'Equal parts strategist and craftsperson. Every review with Maria left us with fewer screens and a clearer product.',
      name: 'Lukas Weber',
      role: 'Founder, Nestara',
    },
  ],
};

export const closing = {
  eyebrow: "Let's work together",
  title: 'Got something worth building?',
  highlight: "Let's talk.",
  text: 'I take on a few product design engagements each quarter, from a focused audit to a full redesign. Tell me what you are working on.',
};
