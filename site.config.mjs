// Content model for the Superthincr site: industries and the case studies inside them.
export const EMAIL = 'hello@superthincr.com';

export const INDUSTRIES = [
  { slug: 'hr-tech', name: 'HR tech', live: true, blurb: 'Hiring, internal mobility and upskilling products.' },
  { slug: 'ai', name: 'AI', blurb: 'AI-native products, agents and copilots.' },
  { slug: 'saas', name: 'SaaS', blurb: 'B2B software, workflows and admin tools.' },
  { slug: 'crypto-web3', name: 'Crypto & Web3', blurb: 'Wallets, exchanges and on-chain products.' },
  { slug: 'ads-offers', name: 'Ads & offers', blurb: 'Ad platforms, offers and promotions.' },
  { slug: 'mobility', name: 'Mobility', blurb: 'Rides, delivery and getting around.' },
];

export const COMPANIES = {
  eightfold: { name: 'Eightfold AI', blurb: 'An AI talent intelligence platform used by large enterprises. I designed its ATS, recruiting dashboards, AI recruiter agent and Career Hub.' },
  relevel: { name: 'Relevel by Unacademy', blurb: 'Test-based hiring: take one test, get a score, get interviews. Courses helped people who missed the cut. It reached about $1M in monthly revenue.' },
};

// Order here is the order on the HR tech page.
export const CASES = [
  { slug: 'eightfold-talent-tracking', company: 'eightfold', title: 'Talent Tracking', line: 'An AI-native ATS, from new position to signed offer.', tags: ['ATS', 'Web app'] },
  { slug: 'eightfold-ta-dashboards', company: 'eightfold', title: 'TA dashboards', line: 'Role-based dashboards that turn hiring data into the next action.', tags: ['Dashboards', 'Data'] },
  { slug: 'eightfold-ai-recruiter', company: 'eightfold', title: 'AI Recruiter', line: 'An AI recruiter agent that recruiters shape and hiring teams trust.', tags: ['AI agent', 'Web app'] },
  { slug: 'eightfold-career-hub', company: 'eightfold', title: 'Career Hub', line: 'Internal mobility, so employees can see their next role inside the company.', tags: ['Talent', 'Web app'] },
  { slug: 'relevel-one-score', company: 'relevel', title: 'One test score', line: 'One test score in place of a CV, on mobile and web.', tags: ['Hiring', 'Mobile web'] },
  { slug: 'relevel-courses', company: 'relevel', title: 'Courses', line: 'Upskilling courses for people who missed the cut.', tags: ['Edtech', 'Mobile web'] },
  { slug: 'relevel-achievers', company: 'relevel', title: 'Achievers', line: 'Trust and growth design: real hires sell the test.', tags: ['Growth', 'Mobile web'] },
  { slug: 'relevel-design-system', company: 'relevel', title: 'Design system', line: 'One design system for app, web and mobile web.', tags: ['Design system'] },
];
