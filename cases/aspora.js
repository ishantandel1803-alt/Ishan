/* ---------- Aspora case study v2 (ambassador → UX Researcher, GTM on the ground) ----------
   Open as case.html?p=aspora. See cases/project-one.js for every block type.
   v1 backup: content/projects/aspora/aspora-case-v1-backup.js
   Sources: content/projects/aspora/README.md (Ishan's answers, 26 Dec 2026).
   Rules: the Aspora TEAM designed and built product changes; never say Ishan redesigned screens.
   Reports are confidential: never show or quote them.
   PENDING: exact event numbers (Ishan sending), which suggestions the team adopted,
   what 51% → 84% measured (removed until confirmed), user quotes, ground photos.
---------------------------------------------------------------- */
const ASPORA_STORES = [
  { store: 'appstore',   href: 'https://apps.apple.com/app/id6444683240' },
  { store: 'googleplay', href: 'https://play.google.com/store/apps/details?id=tech.vance.app' },
];

const CASE = {
  title: 'Aspora: earning trust on the ground',
  accent: '#5523b2',
  theme: { vars: { '--cs-icon-bg': '#5523b2', '--cs-icon-pad': '0px', '--cs-icon-fit': 'cover' } },
  blocks: [

    { type: 'hero',
      icon: 'img/aspora/icon.svg',
      title: 'Getting people to trust a startup *with their money*',
      intro: 'Aspora helps Indians abroad send money home at Google rates. I joined as a ground ambassador, ran events at Indian festivals across London and brought in 1,000+ downloads myself. Along the way I studied why people did or didn’t trust us, and fed it back to the team.',
      meta: [
        { label: 'Role',     value: 'Ambassador → UX Researcher' },
        { label: 'Timeline', value: 'Feb – Nov 2025' },
        { label: 'Where',    value: 'London, on the ground' },
        { label: 'Market',   value: 'B2C fintech, remittance' },
      ],
      stores: ASPORA_STORES },

    { type: 'results', dark: true, cols: 2,
      eyebrow: 'At a glance',
      title: 'Go-to-market, *one conversation at a time*',
      items: [
        { num: '~10',    label: 'on-ground events at Indian festivals in London' },
        { num: '1,000+', label: 'app downloads I brought in personally' },
      ] },

    { type: 'statement',
      eyebrow: 'The problem',
      title: 'People already had a way to send money. *Switching meant trust.*',
      text: 'Most people used Revolut or their bank and paid more for it. Moving to Aspora meant trusting an unknown startup with their savings, their bank details and their ID.' },

    { type: 'cards', cols: 2,
      eyebrow: 'What held people back',
      title: 'Four fears came up *at every event*',
      items: [
        { title: 'Is it a scam?',      text: 'A new app asking for money set off alarm bells straight away.' },
        { title: 'Hidden fees',        text: 'People had been caught by fees before and expected a catch.' },
        { title: 'Who are you?',       text: 'An unknown brand had to earn the trust a bank already had.' },
        { title: 'My bank and my ID',  text: 'Handing over bank and ID details to a startup felt like the biggest risk.' },
      ] },

    { type: 'cards', cols: 3,
      eyebrow: 'How I worked',
      title: 'From festival stalls to *input for the team*',
      items: [
        { title: 'Ran festive events',     text: 'Set up at Indian festive events, pitched the app live and started conversations.' },
        { title: 'Live walkthroughs',      text: 'Helped people download and set up the app step by step, and watched where they hesitated.' },
        { title: 'Voice notes to pointers', text: 'Recorded voice notes at every event, then used AI to turn them into clear pointers for the office.' },
        { title: 'Tracked behaviour',      text: 'Logged how people reacted, what they asked and what made them say yes or walk away.' },
        { title: 'Escalated queries',      text: 'Passed user questions to the team in real time and followed up until they were resolved.' },
      ] },

    { type: 'cards', cols: 2,
      eyebrow: 'The insight',
      title: 'One pitch didn’t fit *every community*',
      items: [
        { title: 'Gujarati events: price first', text: 'Calculative and rate-focused. Gifts and a warm chat opened the door, but the real question was the exchange rate. Brand trust mattered less than the numbers.' },
        { title: 'Bengali events: trust first',  text: 'Gifts and freebies didn’t land. Story did. People wanted to know who we were and why they could trust us, and were happy to pay if they did.' },
      ] },

    { type: 'statement', dark: true,
      eyebrow: 'What I suggested',
      title: 'Turning what I heard into *a playbook for the team*',
      items: [
        { title: 'Show the live Google rate', text: 'Put the live rate front and centre in marketing, for price-led audiences.' },
        { title: 'Build trust',              text: 'Answer the scam, fees and data fears before people have to ask.' },
        { title: 'Tell the founder story',   text: 'Give trust-led audiences a reason to believe in the people behind the app.' },
        { title: 'Build community',          text: 'Grow through the communities people already belong to, not just ads.' },
      ] },

    { type: 'gallery', cols: 2,
      eyebrow: 'On the ground',
      title: 'You learn more in an afternoon than *a week of desk research*',
      images: [
        { src: 'img/aspora/field-1.jpg', label: 'Walking a user through the app at an Aspora stand' },
        { src: 'img/aspora/field-2.jpg', label: 'Answering questions at a community event in London' },
      ] },

    { type: 'figure',
      eyebrow: 'The referral flow',
      title: 'Where the findings landed: *invite and earn*',
      text: 'My findings on the referral and onboarding screens went to the product team, who designed and shipped the rework.',
      images: [{ src: 'img/aspora/referral-flow.mp4', poster: 'img/aspora/referral-flow-poster.jpg', label: 'Aspora referral flow: invite and earn', caption: 'Aspora’s referral flow (designed by the Aspora team).' }] },

    { type: 'insights',
      eyebrow: 'What I learned',
      title: 'With money, *trust is the product*',
      items: [
        { title: 'Trust comes before features', text: 'Nobody cared about the app until they believed their money was safe.' },
        { title: 'Go-to-market is local',       text: 'The same product needed a different reason to say yes in each community.' },
        { title: 'Marketing and UX are close',  text: 'Both are about understanding people deeply enough to meet them where they are.' },
      ] },

    { type: 'end', title: 'Try *Aspora*', cta: { label: 'Back to work', href: 'index.html#work' }, stores: ASPORA_STORES },
  ],
};
