/* ---------- Aspora case study (UX Researcher, on the ground) ----------
   Open as case.html?p=aspora. See cases/project-one.js for every block type.
   Role confirmed by Ishan 2026-12-12: UX Researcher. He collected user feedback on the ground;
   the Aspora TEAM designed and built the changes. Never say he redesigned the flow.
   Sources: content/career-profile.md (Aspora), content/projects/aspora/assets (field photos, the
   "image 419" bullet card from his earlier case study, the referral-flow video).
   PENDING from Ishan: 1–2 concrete feedback examples and what changed; what 51% → 84% measured.
---------------------------------------------------------------- */
const ASPORA_STORES = [
  { store: 'appstore',   href: 'https://apps.apple.com/app/id6444683240' },
  { store: 'googleplay', href: 'https://play.google.com/store/apps/details?id=tech.vance.app' },
];

const CASE = {
  title: 'Aspora: field research behind referrals',
  accent: '#5523b2',
  theme: { vars: { '--cs-icon-bg': '#5523b2', '--cs-icon-pad': '0px', '--cs-icon-fit': 'cover' } },
  blocks: [

    { type: 'hero',
      icon: 'img/aspora/icon.svg',   // vector redraw of Aspora's app icon (brand purple #5523b2)
      title: 'Field research that shaped Aspora’s *referral and onboarding* flows',
      intro: 'Aspora helps Indians abroad send money home at fair rates. As a UX Researcher in London, I met users face to face, watched where they got stuck and fed it back to the product team. The team reworked the referral flow around those findings, and referral conversion rose from 51% to 84%.',
      meta: [
        { label: 'Role',     value: 'UX Researcher' },
        { label: 'Timeline', value: 'Feb – Nov 2025' },
        { label: 'Where',    value: 'London, on-site' },
        { label: 'Market',   value: 'B2C fintech, remittance' },
      ],
      stores: ASPORA_STORES },

    { type: 'results', dark: true, cols: 2,
      eyebrow: 'At a glance',
      title: 'Research on the ground, *results in the product*',
      items: [
        { num: '51% → 84%', label: 'referral conversion after the team’s rework, shaped by my findings' },
        { num: '30+',       label: 'app downloads per event, through live walkthroughs' },
      ] },

    { type: 'statement',
      eyebrow: 'The problem',
      title: 'People wanted to send money home, but *dropped off* before they finished',
      text: 'To understand why, I went where Aspora’s users were and watched them use the app, screen by screen.' },

    { type: 'cards', cols: 3,
      eyebrow: 'What I did',
      title: 'Five ways I turned *conversations into product input*',
      items: [
        { title: 'On-ground interviews', text: 'Talked to people sending money home at community events to uncover real pain points.' },
        { title: 'Live walkthroughs', text: 'Helped people download and set up the app step by step, and watched where they hesitated.' },
        { title: 'Logged friction', text: 'Captured live reactions (confusion, trust worries) in the referral and onboarding screens to inform product feedback.' },
        { title: 'Escalated queries', text: 'Passed user queries to the team in real time and followed up until they were resolved.' },
        { title: 'Local partnerships', text: 'Secured local shop partnerships to grow Aspora’s presence in the community.' },
      ] },

    { type: 'gallery', cols: 2,
      eyebrow: 'In the field',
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
      title: 'Communication is a *design skill*',
      items: [
        { title: 'Say it differently each time', text: 'Explaining the same feature differently to each person taught me that communication is a design skill, not just a writing skill.' },
        { title: 'Marketing and UX are close', text: 'Both are about understanding people deeply enough to meet them where they are.' },
        { title: 'Go where the users are', text: 'The “why” behind a drop-off rarely shows up in a dashboard. It shows up in a conversation.' },
      ] },

    { type: 'end', title: 'Try *Aspora*', cta: { label: 'Back to work', href: 'index.html#work' }, stores: ASPORA_STORES },
  ],
};
