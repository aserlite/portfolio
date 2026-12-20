import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Génère dist/sitemap.xml + dist/robots.txt à partir de projects.json.
// Exécuté dans le build APRÈS vite build (dist/ doit exister) :
//   "build": "tsc -b && vite build && node scripts/generate-sitemap.js && ..."
// Les projets ajoutés via `npm run add-project` apparaissent donc
// automatiquement au build suivant.

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const SITE_URL = 'https://aserlite.github.io/portfolio';
const distDir = path.join(root, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('❌ dist/ introuvable — lancer vite build avant ce script.');
  process.exit(1);
}

const projects = JSON.parse(
  fs.readFileSync(path.join(root, 'src/assets/data/projects.json'), 'utf-8')
);

const lastmod = new Date().toISOString().slice(0, 10);

// Pages statiques indexables + une URL par projet.
const staticPaths = ['/', '/projects', '/me', '/contact'];
const urls = [
  ...staticPaths.map((p) => `${SITE_URL}${p}`),
  ...projects.map((p) => `${SITE_URL}/project/${p.id}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf-8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf-8');

console.log(
  `🗺️  sitemap.xml : ${urls.length} URLs (${staticPaths.length} pages + ${projects.length} projets), lastmod ${lastmod}`
);
console.log(`🤖 robots.txt : Sitemap ${SITE_URL}/sitemap.xml`);
