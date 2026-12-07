/* ---------- W'supMate case study (founder + product design) ----------
   Open as case.html?p=wsupmate. See cases/project-one.js for every block type.
   Sources: content/projects/wsupmate/sources/wsupmate-progress-tracker.md (4 Oct – 16 Nov 2026),
   the W'supMate pitch deck, the W'sup design canvas, and Ishan's 0→1 case study PDF (1 Dec 2026,
   sources/W'supMate · 0→1 Product Design & GTM Case Study.pdf). Rewritten 2 Dec to be scannable:
   the headings alone tell the story. Previous long version: content/projects/wsupmate/wsupmate-case-v1-backup.js.
   Numbers from the 1 Dec PDF: 200+ downloads, ~100 café visits in a day, 164 hackathon registrations.
   The ~₹5,000 figure is left out until it's clear whose revenue it was.
   Rules: no names of ambassadors or partners' staff, never framed as dating, no fake numbers.
---------------------------------------------------------------- */
const WSUP_STORES = [
  { store: 'appstore',   href: 'https://apps.apple.com/in/app/wsupmate/id6825712555' },
  { store: 'googleplay', href: 'https://play.google.com/store/apps/details?id=com.lookafter.wsup.prod' },
];
const S = (id, label) => ({ src: `img/wsupmate/screens/${id}.jpg`, label });

const CASE = {
  title: "W'supMate: a mate for every plan",
  accent: '#284732',
  loader: { video: 'img/wsupmate/logo-animation.mp4', poster: 'img/wsupmate/logo-animation-poster.jpg', bg: '#284731', until: 3 },
  theme: {
    fonts: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap',
    vars: {
      '--bg': '#fbf8e6',
      '--ink': '#1c3324',
      '--cs-dark': '#1c3324',
      '--cream': '#fffedf',
      '--cs-accent-dark': '#ffd66b',
      '--display': '"DM Serif Display", Georgia, serif',
      '--ui': '"Inter", system-ui, sans-serif',
      '--cs-icon-bg': '#284732',
      '--cs-icon-pad': '0px',
      '--cs-icon-fit': 'cover',
    },
  },
  blocks: [

    { type: 'hero',
      icon: 'img/wsupmate/icon.png',
      title: 'Designing a *consumer app* from concept to go-to-market and a first paying partner',
      intro: "W'supMate is an intent app: post what you feel like doing, get matched with one person who has the same intent, and go. I was founder and product designer, from first sketch to launch, brand and the first café partnership.",
      meta: [
        { label: 'Role',     value: 'Founder & Product Designer' },
        { label: 'Timeline', value: 'Oct – Dec 2026 (~8 weeks)' },
        { label: 'Status',   value: 'Live on iOS and Android' },
        { label: 'Team',     value: 'Engineers, 4 campus ambassadors' },
        { label: 'Mentor',   value: 'Charles Irving (business development)' },
        { label: 'Market',   value: 'B2C (students) + B2B (café partners)' },
        { label: 'Website',  value: 'heywsup.life', href: 'https://www.heywsup.life/' },
      ],
      stores: WSUP_STORES },

    { type: 'showcase', marquee: true, phoneWidth: 'clamp(150px, 15vw, 200px)',   // smaller than the default strip
      images: [
        { src: 'img/wsupmate/store-v2-01.jpg', label: 'Mates for every plan' },
        { src: 'img/wsupmate/store-v2-02.jpg', label: 'Home: post your plan in one line' },
        { src: 'img/wsupmate/store-v2-03.jpg', label: 'Peek at who wants the same' },
        { src: 'img/wsupmate/store-v2-04.jpg', label: 'Both say yes. It’s a plan.' },
        { src: 'img/wsupmate/store-v2-05.jpg', label: 'Mates: see what your friends are up to' },
        { src: 'img/wsupmate/store-v2-06.jpg', label: 'Join a community. Meet your tribe.' },
        { src: 'img/wsupmate/store-v2-07.jpg', label: 'Map: pick a place, get matched' },
      ] },

    { type: 'results', dark: true, cols: 4,
      eyebrow: 'At a glance',
      title: 'What *eight weeks* produced',
      items: [
        { num: '200+', label: 'downloads, with no paid media' },
        { num: '3',    label: 'events organised to bring people onto the app' },
        { num: '~100', label: 'students at the partner café in one day, through the app' },
        { num: '164',  label: 'registrations for a hackathon promoted on the app' },
        // TODO: intents posted, once pulled from the backend. Then set cols: 5 or drop one item.
        // { num: '', label: 'intents posted' },
      ] },

    { type: 'statement', dark: true,
      eyebrow: 'The problem',
      title: 'Two people have the same intent *and never find out*',
      text: 'Everyone knows a guy who knows a guy who knows a guy. Yet two people can have the exact same intent, at the same time, and never find each other.',
      items: [
        { title: 'Reach', text: 'You might have 300 contacts, but you only message a few friends or one group chat. Most people never hear what you want to do.' },
        { title: 'Visibility', text: 'Nobody posts what they feel like doing on their story or status. Social media shows what people did, not what they want to do next.' },
        { title: 'Effort', text: 'Event and meetup apps turn going out into a job in itself.' },
        { title: 'Drop-off', text: 'Match-first apps make you match, then work out what to do. It takes time, and it often goes nowhere.' },
      ] },

    { type: 'statement',
      eyebrow: 'The solution',
      title: 'W’supMate matches you with someone who has *the same intent*, right now.' },

    { type: 'decisions',
      eyebrow: 'Key decisions',
      title: 'Five pivots in eight weeks, each to get *a real plan to happen faster*',
      items: [
        { decision: 'Make intents the product, and events only a fallback.',
          why: 'Events seed demand; one-on-one intents are what build the network.',
          impact: '*Kept us from becoming another event listing.*' },
        { decision: 'Test matching through X DMs before building the app.',
          why: 'A matching bot let us check demand with zero build.',
          impact: 'It later became the *iPhone bridge* while the App Store listing was pending, so no user was left without a way in.' },
        { decision: 'Hand engineers a playable prototype, not static screens.',
          why: 'A 9-screen core flow grew into a clickable 4-tab app, then a production V1 file on 7 Nov.',
          impact: '*Ended the drift* between what was designed and what was built.' },
        { decision: 'Launch on one campus in Pune instead of Dubai and London.',
          why: 'A match needs two people with the same intent, at the same time, on the same campus. Density beats reach.',
          num: '1', impact: 'campus, reached through ambassadors, before opening the next' },
        { decision: 'Reposition as “the plans app”, strictly one-on-one.',
          why: 'Early users read one-on-one matching with photos as a dating app.',
          impact: '*Removed the biggest trust blocker*, and moved groups into Communities, which opened a B2B line.' },
      ] },

    { type: 'list',
      eyebrow: 'The core flow',
      title: 'Post a plan, get matched, *go*',
      text: 'Every screen is built to get people off the app and into the plan. The design principle I set on day one: this is the social app that wants you to close it.',
      items: [
        '*Home*: one line, “What do you feel like doing?”',
        '*Peek*: see who has the same intent, at the same time, and tap “I’m in”',
        '*Plan*: they propose a time and place; accept, and it’s a plan',
        '*Chat*: opens with the plan card, directions and quick replies like “On my way”',
      ],
      screens: [S('home', 'Home: what do you feel like doing?'), S('peek', 'Peek: someone posting the same plan'), S('its-a-plan', 'It’s a plan'), S('chat', 'The plan chat')] },

    { type: 'figure',
      images: [{ src: 'img/wsupmate/how-it-works.mp4', poster: 'img/wsupmate/how-it-works-poster.jpg', label: 'How W’supMate works: post, match, plan, go', max: 360, caption: 'How it works, in 18 seconds.' }] },

    { type: 'list',
      eyebrow: 'Trust and safety',
      title: 'Meeting a stranger had to feel like *being introduced by a friend*',
      text: 'Everyone appears as a hand-drawn doodle; the real photo only flips round once both people say yes.',
      items: [
        '*Doodle first, photo after yes*',
        '*Selfie check at sign-up*, 18+ only, and a verified badge',
        '*Mutual opt-in* at every step: no chat without two yeses',
        '*Never charge for safety*, first plans or photo reveal: a rule written into the business model',
      ],
      screens: [S('profile-popup', 'Tap a face to see their profile'), S('visibility', 'Where you’re reachable'), S('mate', 'Plans and people you met'), S('rate', 'How was it?')] },

    { type: 'cards', cols: 3,
      eyebrow: 'Go-to-market',
      title: 'A café deal that *paid for its own discount*',
      text: 'The first campaign turned the core loop into an offer at a café next to campus: “Post your intent. Get matched. Get a free cold coffee.”',
      items: [
        { title: 'QR posters, two ways in', text: 'Android users scanned to Google Play with an invite code built in. iPhone users went to a prefilled X DM until the iOS app launched.' },
        { title: 'Show your match to redeem', text: 'Every redemption was also a completed plan, so the campaign was the core loop.' },
        { title: 'The café pays, students don’t', text: 'Matched students get 10% off; the café pays W’supMate a 10% commission, which funds the discount. Users stay free.' },
      ] },

    { type: 'gallery', cols: 3,
      eyebrow: 'Launch day',
      title: '*~100 students* came to the café through the app in one day',
      images: [
        { src: 'img/wsupmate/cafe-1.jpg', label: 'Matched students with their coffee' },
        { src: 'img/wsupmate/cafe-2.jpg', label: 'Redeeming a match at the counter' },
        { src: 'img/wsupmate/cafe-3.jpg', label: 'The evening rush' },
      ] },

    { type: 'cards', cols: 2,
      eyebrow: 'Events as acquisition',
      title: 'A *164-person hackathon* with teams formed by intent',
      text: 'Future Founders Lab, a one-day AI hackathon at Kingston University, London, sponsored by Canva, Lovable and Manus AI, was listed on W’supMate.',
      items: [
        { title: '164 registrations', text: 'For a hackathon promoted on W’supMate.' },
        { title: 'Teams by intent', text: 'Teams formed by posting what they wanted to build, the same way a coffee plan works. It became our template for onboarding whole communities.' },
      ] },

    { type: 'list',
      eyebrow: 'What didn’t work',
      title: 'Downloads hit the goal. *Notifications were the miss.*',
      text: 'Most new users never turned notifications on, so we couldn’t reach them with matches or plan updates, and attention dropped fast. I made notifications the centre of the revamp.',
      items: [
        'An onboarding screen framed as value: “Don’t miss people, plans, places.”',
        'In-app pop-ups, and a home-screen prompt for anyone still opted out',
        'A push playbook: 6 user segments, 2 a day at most, quiet hours, local-language lines',
      ],
      screens: [S('notifications', 'Turn on notifications, framed as value')] },

    { type: 'insights',
      eyebrow: 'What I learned',
      title: 'Plans that happen are the metric, *not installs*',
      items: [
        { title: 'Reachability is part of the product', text: 'A match nobody sees never happens. Notification opt-in is now tracked as an activation metric, next to the first post.' },
        { title: 'Installs aren’t the goal', text: 'I moved the team’s goals from downloads to match rate, plans that happen and repeat plans, with gates before any new campus opens.' },
        { title: 'Pricing should follow ticket size', text: 'A 10% commission on a ~₹50 coffee earns about ₹5. That works for a turf booking, not a coffee, so small tickets get a per-person fee instead.' },
      ] },

    { type: 'reflection',
      eyebrow: 'Next',
      title: 'What’s *next*',
      items: [
        { name: 'Measure the funnel', tools: 'Analytics', text: 'Intent → match → plan → happened → repeat. The gates: 60% of intents matched within 48 hours, 50% of plans happen, 30% plan again within two weeks.' },
        { name: 'Open the next campuses', tools: 'GTM', text: 'The City GTM Playbook is ready for London (Kingston University) and Bangalore: one anchor campus, everything within a 2-mile radius.' },
        { name: 'Design the partner side', tools: 'B2B', text: 'Redeem codes on the plan, a partner view and a monthly footfall report: the tools venues need to keep paying.' },
      ] },

    { type: 'end', title: 'Try *W’supMate*', cta: { label: 'Back to work', href: 'index.html#work' }, stores: WSUP_STORES },
  ],
};
