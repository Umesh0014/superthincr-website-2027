import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const template = readFileSync(join(root, 'page-template.html'), 'utf8');

const curatedRoutes = [
  'works','services','industries','solutions','blog-categories','works-categories','blog-authors','pricing','about','blog','contact','referral','sitemap','privacy-policy','cookie-policy','editorial-policy','ai-instructions',
  'solutions/product-redesign','solutions/mvp','solutions/team-extension',
  ...['fintech','web3','hr-tech','cybersecurity','healthcare','saas','ai'].map(x=>`industries/${x}`),
  ...['branding','brand-identity','logo-design','pitch-deck','rebranding','graphic-design','ui-ux-design','ux-audit','ux-research-services','ui-concept','mobile-design','customer-experience-design','financial-services-design-agency','product-discovery','proof-of-concept','web-design','b2b-web-design-agency','enterprise-website-design-agency','website-redesign','landing-page-design','web-design-consulting-services','bank-web-design','custom-wordpress-theme-design','ecommerce-web-design-company','responsive-web-design','startup-web-design-agency','wordpress-web-design-agency','wow-web-design','web-development','mvp-development','mobile-development','webflow','corporate-website-development','design-engineering'].map(x=>`services/${x}`),
  ...['sydney','brisbane','chicago','boston','seattle','dallas','amsterdam','san-diego','san-francisco','atlanta','washington-dc','abu-dhabi','melbourne','london','los-angeles','new-york','singapore','denver','dubai'].map(x=>`services/ui-ux-design/${x}`),
  'web-design/birmingham','web-design/manchester',
  ...['ai','branding','fintech','healthcare','product-discovery-and-strategy','saas','team-and-staffing','ui-ux-design','web-3','web-design','web-development'].map(x=>`blog-categories/${x}`),
  ...['ai','branding','fintech','healthcare','product-discovery-strategy','saas','team-staffing','ui-ux-design','web-design','web-development','web3'].map(x=>`works-categories/${x}`),
  ...['alyona-deieieva','anastasiia-tuchapets','andrii-medintsev','oleksii-kovalchuk','olena-zotova','valeriia-serohina','vladislav-gavriluk'].map(x=>`blog-authors/${x}`),
  ...['myso','wordpress','qtalent','gradwork','sinta','documotor','world-delete','voxe','mintyswap','players-health'].map(x=>`case/${x}`),
  ...['cognify','advisorworld','born-to-build','guestwise','ping','nexora','mojo-cx','enzyme'].map(x=>`works/${x}`),
  ...['style-guide-vs-brand-guide','mental-health-app-design-principles-and-patterns','eu-ai-act-guide-for-design','brand-implementation','healthcare-branding','hipaa-compliant-website-design','healthcare-website-redesign','alignment-design-principle','global-branding','branding-process','brand-swot-analysis','website-convertion-rate','landing-page-examples','branding-examples','best-saas-websites','filter-ui-examples','explorer-brand-archetype','b2b-branding-in-saas','10-ux-design-quotes','how-to-design-a-saas-application','ux-statistics','dark-patterns','form-design','chatbot-ui','typography-in-app-design','product-onboarding'].map(x=>`blog/${x}`)
];

const sourceRoutes = readFileSync(join(root, 'source-routes.txt'), 'utf8')
  .split(/\r?\n/)
  .map((route) => route.trim().replace(/^\/+|\/+$/g, ''))
  .filter(Boolean);

const routes = [...new Set([...sourceRoutes, ...curatedRoutes])].sort();

for (const route of routes) {
  const directory = join(out, route);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'index.html'), template);
}

writeFileSync(
  join(out, 'routes.js'),
  `window.AROUNDA_ROUTES=${JSON.stringify(routes.map((route) => `/${route}`))};\n`
);
writeFileSync(join(out, '404.html'), template);

console.log(`Generated ${routes.length} inner pages.`);
