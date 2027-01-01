// Everything on the home page that is not a case study. Edit here, not in the pages.
export const site = {
  name: 'Nafis',
  fullName: 'Rachmad Nafisholeh',
  role: 'AI-native full stack engineer',
  years: 'building apps since 2016',
  stack: 'React, React Native, TypeScript, Node.js', // the words recruiters search for, the same as in the CV
  // Search result and link preview of the home page. Google cuts it after about 155 characters.
  description: 'AI-native full stack engineer: React, React Native, TypeScript, Node.js. I build what catches the mistakes of AI agents. Before: Exodus, Keller Williams. Remote.',
  // First screen: facts only, no describing myself. **What the eye should catch**, _where_.
  facts: [
    'An AI agent writes most of my code. I build **what catches its mistakes**.',
    // The 80% is my estimate, the same line as in the CV.
    'My AI agent tests our app like a real user, and cut our testing time by about **80%**, by my estimate. When eight bugs were hidden from my agents, they found **six**.',
    'Now: a **sales platform for car brands**. Before: a **crypto wallet** at _Exodus_, and a CRM for about **200,000 real estate agents** at _Keller Williams_, where I led seven frontend engineers.',
    '**Remote since 2018**. I live in Indonesia (UTC+7).',
  ],
  // The one highlight of the home page. Results, links and the list under it show only when their case study is published.
  tester: {
    id: 'agentic-qa-runner',
    title: 'Watch the agent test a shop',
    text: 'It clicks through the app like a real user, checks that each change works, and saves screenshots and video as proof.',
    // Plain words first, then the name that engineers and recruiters look for. The same words as in the CV.
    term: 'agentic QA harness',
    real: 'At work, the AI writes the steps itself and repairs them when a screen changes.',
    // **The number** is the link to its case study, `rest` ends the sentence.
    results: [
      { id: 'agentic-qa-runner', number: '25 of 26 checks', rest: 'passed on a colleague’s change. The other one was a real bug.' },
      { id: 'verification-reports', number: 'More than 40 test reports', rest: 'with video proof in two months.' },
      { id: 'agentic-qa-runner', number: 'Long runs are up to 2.8 times faster', rest: 'with three browsers at once.' },
    ],
  },
  // How I check what AI makes: case studies and notes, the strongest proof first. An entry shows only when its text is published.
  checks: {
    title: 'How I check what AI makes',
    list: [
      { id: 'planted-bugs', line: 'They ran a made-up business in a private copy of our app. Later, in a harder round, my checks caught only three of nine.' },
      { id: 'ai-documentation-twelve-percent-wrong', line: '897 statements checked against the code. 107 did not match.' },
      { id: 'when-i-overrule-my-ai', line: 'It asked me 75 questions and marked the answer it would pick. These are the nine where I chose another one.' },
      { id: 'prove-it-first', line: 'It told me not to build something, and offered a better idea. I asked for proof.' },
      { id: 'what-ai-reviewers-never-ask', line: 'They found real bugs that I had missed. They also helped me to polish code that should not exist.' },
      { id: 'a-great-number-i-withdrew', line: 'The first count was a perfect headline. Then I asked where each input came from.' },
    ],
  },
  // Badge photo: put the file in public/ and set e.g. '/badge-photo.jpg'. Empty shows the monogram.
  photo: '/badge-photo.jpg',
  // Case studies listed first, best first. The last name always closes the visible list, the rest sit behind "Show more".
  featured: ['the-fix-in-the-ticket-changed-nothing', 'sending-records-again-after-an-outage', 'export-background-job', 'proof-before-the-review', 'exodus-cloud-backup', 'kw-map-demo', 'exodus-cpu-incident', 'admin-bundle-split', 'single-sign-out', 'agent-navigation', 'test-data-mcp', 'phone-otp-verification', 'exodus-news-service', 'hanging-badge', 'kw-email-charts', 'kw-pubsub-worker', 'exodus-rerender', 'exodus-animations-switch', 'muslimnesia-rebuild'],
  notesIntro: 'Short notes about things I learnt at work.',
  // PostHog project key (public by design, safe to commit). Empty = no analytics.
  analytics: { key: 'phc_quhYW6wUG3688o32CQzuPPvkEHGFQeVbRLsdM90ZmvD', apiHost: 'https://us.i.posthog.com', domain: 'nafisholeh.github.io' },
  links: {
    github: 'https://github.com/nafisholeh',
    linkedin: 'https://www.linkedin.com/in/rachmad-nafisholeh/',
    scholar: 'https://scholar.google.com/citations?user=o04WPNoAAAAJ', // only in the person data, for search engines
    cv: '/cv.pdf',
    email: 'rachmadnafisholeh@gmail.com', // the same address as in the CV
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
  // First line of the career page. Same facts as the CV.
  careerIntro: 'Remote since 2018, from Indonesia (UTC+7). I work with React, React Native, Next.js, TypeScript, Node.js, NestJS, GraphQL, PostgreSQL and MongoDB.',
  // Career page, newest first. Same facts as the CV. `org` links a role to its case studies.
  career: [
    { org: 'Appvantage', role: 'Full Stack Engineer', period: 'Oct 2024 – now', place: 'remote, company in Singapore', line: 'A sales platform and a CRM for car brands and their dealers. I also build the AI tooling my team tests with.' },
    { org: 'AskNeedle', role: 'Full Stack Engineer', period: 'Jul – Oct 2024', place: 'remote, company in Singapore', line: 'AI-made ads and email campaigns for more than 150 online shops.' },
    { org: 'Exodus', role: 'Full Stack Engineer', period: 'Mar 2022 – Oct 2023', place: 'remote, company in the United States', line: 'A crypto wallet for more than 150 currencies, on phone, desktop and browser.' },
    { org: 'Keller Williams', role: 'Frontend Lead', period: 'Dec 2018 – Mar 2022', place: 'remote, company in the United States', line: 'The CRM that about 200,000 real estate agents work in. I led seven frontend engineers.' },
    { org: 'Muslimnesia', role: 'Frontend Engineer', period: 'Sep 2018 – Feb 2019', place: 'remote, company in Indonesia', line: 'A lifestyle app with prayer times, a mosque map and a marketplace.' },
    { org: 'IdCosCi Labs', role: 'Android Developer', period: 'Aug 2016 – Aug 2018', place: 'Surabaya, Indonesia', line: 'Field apps for a gas producer and for government surveyors, and a medical-records app for cancer specialists.' },
  ],
  education: [
    { name: 'Pusan National University, South Korea', period: '2014 – 2016', line: 'Big Data. Research assistant in a networked systems lab.', url: '' },
    { name: 'Sepuluh Nopember Institute of Technology, Indonesia', period: '2009 – 2013', line: 'Computer Science. Second place in a national wireless innovation contest and in a regional game contest.', url: '' },
  ],
};
