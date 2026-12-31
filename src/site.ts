// Everything on the home page that is not a case study. Edit here, not in the pages.
export const site = {
  name: 'Nafis',
  fullName: 'Rachmad Nafisholeh',
  role: 'AI-native full stack engineer',
  years: '8 years',
  // First screen: facts only, no describing myself. **What the eye should catch**, _where_.
  facts: [
    // The 80% is my estimate, the same line as in the CV.
    'I built an **AI agent that tests our app**. It cut our testing time by about **80%**, by my estimate.',
    'Now: a **sales platform for car brands**.',
    'Before: a **crypto wallet** at _Exodus_, and a CRM for about **200,000 real estate agents** at _Keller Williams_.',
  ],
  // The one highlight of the home page. Numbers, links and the list under it show only when their case study is published.
  tester: {
    id: 'agentic-qa-runner',
    where: 'My current job, 2026',
    title: 'I built an AI that tests our app the way a person does',
    text: [
      'It clicks through the app like a real user, checks that each change works, and saves screenshots and video as proof.',
      'A check that took a person a long session now runs on request.',
    ],
    // Plain words first, then the name that engineers and recruiters look for. The same words as in the CV.
    term: 'agentic QA harness',
    real: 'At work, the AI writes the steps itself and repairs them when a screen changes.',
    numbers: [
      { id: 'agentic-qa-runner', value: 'Up to 2.8×', text: 'faster long runs, with three browsers at once' },
      { id: 'verification-reports', value: '40+', text: 'test reports with video proof, in two months' },
      { id: 'agentic-qa-runner', value: '25 of 26', text: 'checks passed on a colleague’s change. The other one was a real bug.' },
    ],
    more: [
      { id: 'planted-bugs', line: 'They ran a made-up business in a private copy of our app, to find bugs nobody was looking for.' },
      { id: 'agent-navigation', line: 'What it learns becomes shared code, so nobody has to teach it twice. 35 user journeys so far.' },
      { id: 'test-data-mcp', line: 'Testers ask for test data in plain words and no longer wait for me.' },
      { id: 'docs-for-people-and-ai', line: 'AI wrote the drafts, and a second AI checked each statement against the code.' },
    ],
  },
  // Badge photo: put the file in public/ and set e.g. '/badge-photo.jpg'. Empty shows the monogram.
  photo: '/badge-photo.jpg',
  // Case studies listed first, best first. The last name always closes the visible list, the rest sit behind "Show more".
  featured: ['export-background-job', 'admin-bundle-split', 'exodus-cloud-backup', 'kw-map-demo', 'phone-otp-verification', 'exodus-news-service', 'hanging-badge', 'single-sign-out', 'exodus-cpu-incident', 'kw-email-charts', 'kw-pubsub-worker', 'exodus-rerender', 'exodus-animations-switch', 'muslimnesia-rebuild'],
  // Case studies with something to play with.
  demos: { 'kw-map-demo': 'with a map you can drag' } as Record<string, string>,
  notesIntro: 'Short pieces on judgement: what I check, what I refuse to trust, and what changed my mind. Each one comes from real work.',
  // PostHog project key (public by design, safe to commit). Empty = no analytics.
  analytics: { key: 'phc_quhYW6wUG3688o32CQzuPPvkEHGFQeVbRLsdM90ZmvD', apiHost: 'https://us.i.posthog.com', domain: 'nafisholeh.github.io' },
  links: {
    github: 'https://github.com/nafisholeh',
    linkedin: 'https://www.linkedin.com/in/rachmad-nafisholeh/',
    cv: '/cv.pdf',
  },
  // Company name → website. Empty URL shows the name without a link.
  orgs: {
    Appvantage: 'https://www.appvantage.co/about',
    Exodus: 'https://www.exodus.com/',
    'Keller Williams': 'https://www.kw.com/',
    AskNeedle: 'https://www.askneedle.com/',
    Muslimnesia: '', // site is offline
    Freelance: '',
    'This website': '',
  } as Record<string, string>,
  // Career page, newest first. Same facts as the CV. `org` links a role to its case studies.
  career: [
    { org: 'Appvantage', role: 'Full Stack Engineer', period: 'Oct 2024 – now', place: 'Singapore, remote', line: 'A sales platform and a CRM for car brands and their dealers. I also build the AI tooling my team tests with.' },
    { org: 'AskNeedle', role: 'Full Stack Engineer', period: 'Jul – Oct 2024', place: 'Singapore, remote', line: 'AI-made ads and email campaigns for more than 150 online shops.' },
    { org: 'Exodus', role: 'Full Stack Engineer', period: 'Mar 2022 – Oct 2023', place: 'United States, remote', line: 'A crypto wallet for more than 150 currencies, on phone, desktop and browser.' },
    { org: 'Keller Williams', role: 'Frontend Lead', period: 'Dec 2018 – Mar 2022', place: 'United States, remote', line: 'The CRM that about 200,000 real estate agents work in. I led seven frontend engineers.' },
    { org: 'Muslimnesia', role: 'Frontend Engineer', period: 'Sep 2018 – Feb 2019', place: 'Indonesia, remote', line: 'A lifestyle app with prayer times, a mosque map and a marketplace.' },
    { org: 'IdCosCi Labs', role: 'Android Developer', period: 'Aug 2016 – Aug 2018', place: 'Surabaya, Indonesia', line: 'Field apps for a gas producer and for government surveyors, and a medical-records app for cancer specialists.' },
  ],
  education: [
    { name: 'Pusan National University, South Korea', period: '2014 – 2016', line: 'Big Data. Research assistant in a networked systems lab.', url: '' },
    { name: 'Sepuluh Nopember Institute of Technology, Indonesia', period: '2009 – 2013', line: 'Computer Science. Second place in a national wireless innovation contest and in a regional game contest.', url: '' },
  ],
};
