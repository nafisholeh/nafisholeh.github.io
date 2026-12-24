// Everything on the home page that is not a case study. Edit here, not in the pages.
export const site = {
  name: 'Nafis',
  fullName: 'Rachmad Nafisholeh',
  role: 'Software engineer',
  headline: 'Engineering at AI speed, with proof at every step.',
  intro:
    'Eight years building web and mobile products people rely on: a crypto wallet, a CRM for about 200,000 real estate agents, an app with more than 50,000 downloads, and today a sales platform for car brands. I work AI-first: AI helps me plan and write code, and an AI tester I built checks my changes in the real app before they ship.',
  // Badge photo: put the file in public/ and set e.g. '/badge-photo.jpg'. Empty shows the monogram.
  photo: '/badge-photo.jpg',
  // Case studies shown first on the home page, in this order. The rest sit behind "Show all".
  featured: ['kw-map-demo', 'exodus-cloud-backup', 'exodus-news-service', 'kw-pubsub-worker', 'muslimnesia-rebuild'],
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
  // A metric shows only when the case study it comes from is published.
  metrics: [
    { value: '30 → 1', label: 'server CPUs, after I traced a sudden spike to an image cache (2022)', source: 'exodus-cpu-incident', tone: 'cool' },
    { value: '200,000', label: 'personal chart emails a week, built without a single image (2020)', source: 'kw-email-charts', tone: 'cool' },
    { value: '100,000', label: 'shapes on one map, made smooth in time for a live demo (2020)', source: 'kw-map-demo', tone: 'warm' },
    { value: '50,000+', label: 'downloads of an app I rebuilt alone in two months (2018)', source: 'muslimnesia-rebuild', tone: 'warm' },
  ],
};
