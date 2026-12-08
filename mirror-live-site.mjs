import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'dist');
const origin = 'https://arounda.agency';
const routes = [
  '',
  ...readFileSync(join(root, 'source-routes.txt'), 'utf8')
    .split(/\r?\n/)
    .map((route) => route.trim().replace(/^\/+|\/+$/g, ''))
    .filter(Boolean),
];

const uniqueRoutes = [...new Set(routes)];
const failures = [];
let completed = 0;

function rewrite(html) {
  const localSafety = `
<script data-replica-safety>
document.addEventListener('submit',function(event){
  event.preventDefault();
  var form=event.target;
  var success=form.parentElement&&form.parentElement.querySelector('.w-form-done');
  if(success){form.style.display='none';success.style.display='block';}
});
</script>`;

  return html
    .replaceAll('https://www.arounda.agency', '')
    .replaceAll('http://www.arounda.agency', '')
    .replaceAll('https://arounda.agency', '')
    .replaceAll('http://arounda.agency', '')
    .replace(/<script[^>]+src=["'][^"']*googletagmanager[^"']*["'][^>]*><\/script>/gi, '')
    .replace(/<iframe[^>]+googletagmanager[\s\S]*?<\/iframe>/gi, '')
    .replace('</body>', `${localSafety}</body>`);
}

async function mirrorRoute(route) {
  const sourceUrl = route ? `${origin}/${route}` : origin;
  const response = await fetch(sourceUrl, {
    redirect: 'follow',
    headers: {
      'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36',
      accept: 'text/html,application/xhtml+xml',
    },
  });

  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) throw new Error(`Unexpected content type: ${contentType}`);

  const directory = route ? join(output, route) : output;
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'index.html'), rewrite(await response.text()));
  completed += 1;
  if (completed % 25 === 0 || completed === uniqueRoutes.length) {
    console.log(`Mirrored ${completed}/${uniqueRoutes.length}`);
  }
}

const queue = [...uniqueRoutes];
const workers = Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const route = queue.shift();
    try {
      await mirrorRoute(route);
    } catch (error) {
      failures.push({ route: route || '/', error: error.message });
      console.error(`Failed ${route || '/'}: ${error.message}`);
    }
  }
});

await Promise.all(workers);

const legacyRedirects = {
  services: '/services/ui-ux-design/',
  industries: '/industries/saas/',
  solutions: '/solutions/mvp/',
  'blog-categories': '/blog/',
  'works-categories': '/works/',
  'blog-authors': '/blog/',
};

for (const [route, destination] of Object.entries(legacyRedirects)) {
  const directory = join(output, route);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0;url=${destination}">
<title>Opening Arounda</title></head>
<body><p>Opening <a href="${destination}">${destination}</a>…</p>
<script>location.replace(${JSON.stringify(destination)});</script></body></html>`);
}

writeFileSync(join(root, 'mirror-report.json'), JSON.stringify({
  expected: uniqueRoutes.length,
  completed,
  failures,
}, null, 2));

if (failures.length) {
  console.error(`${failures.length} page(s) failed. See mirror-report.json.`);
  process.exitCode = 1;
} else {
  console.log(`Mirrored all ${completed} source pages.`);
}
