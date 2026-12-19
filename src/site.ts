// Everything on the home page that is not a case study. Edit here, not in the pages.
export const site = {
  name: 'Nafis',
  fullName: 'Rachmad Nafisholeh',
  role: 'Software engineer',
  headline: 'Software engineer who ships the fix and the proof.',
  intro:
    'Eight years building web and mobile products people rely on: a crypto wallet, a CRM for about 200,000 real estate agents, an app with more than 50,000 downloads, and today a sales platform for car brands. I care about fast software, safe changes to live data, and proof that my work does what it should.',
  // Badge photo: put the file in public/ and set e.g. '/badge-photo.jpg'. Empty shows the monogram.
  photo: '',
  badgeLine: '8 years · web, mobile, backend',
  badgeMetrics: [
    { value: '50,000+', label: 'app downloads' },
  ],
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
