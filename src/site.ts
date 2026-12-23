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
  badgeLine: '8 years · web, mobile, backend',
  badgeMetrics: [
    { value: '50,000+', label: 'app downloads' },
  ],
  // Case studies shown first on the home page, in this order. The rest sit behind "Show all".
  featured: ['kw-map-demo', 'exodus-cloud-backup', 'muslimnesia-rebuild'],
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
  } as Record<string, string>,
  // A metric shows only when the case study it comes from is published.
  metrics: [
  ],
};
