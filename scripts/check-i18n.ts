import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getProjects, getProjectById, getExperiences } from '../src/services/projectService';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src');
const fr = JSON.parse(fs.readFileSync(path.join(root, 'locales/fr/translation.json'), 'utf-8'));
const en = JSON.parse(fs.readFileSync(path.join(root, 'locales/en/translation.json'), 'utf-8'));

function get(obj: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], obj);
}

// 1. Scanner tous les .tsx pour trouver les clés t('...') et labelKey: '...'
const files: string[] = [];
(function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) files.push(p);
  }
})(root);

const usedKeys = new Set<string>();
for (const f of files) {
  const src = fs.readFileSync(f, 'utf-8');
  for (const m of src.matchAll(/\bt\(\s*'([^']+)'/g)) usedKeys.add(m[1]);
  for (const m of src.matchAll(/labelKey:\s*'([^']+)'/g)) usedKeys.add(m[1]);
}

let errors = 0;
for (const key of usedKeys) {
  if (get(fr, key) === undefined) { console.error(`❌ clé manquante en FR: ${key}`); errors++; }
  if (get(en, key) === undefined) { console.error(`❌ clé manquante en EN: ${key}`); errors++; }
}
console.log(`🔑 ${usedKeys.size} clés t() scannées, ${errors} manquantes`);

// 2. getProjects / getExperiences
const frProjects = getProjects('fr');
const enProjects = getProjects('en');
const frExp = getExperiences('fr');
const enExp = getExperiences('en');
console.log(`📁 projets: FR=${frProjects.length} EN=${enProjects.length} | exp: FR=${frExp.length} EN=${enExp.length}`);
if (enProjects.length !== frProjects.length) { console.error('❌ nombre de projets différent FR/EN'); errors++; }

const p1en = getProjectById('1', 'en');
const p1fr = getProjectById('1', 'fr');
console.log(`🧪 projet 1 EN: "${p1en?.description.slice(0, 60)}..."`);
console.log(`🧪 projet 1 FR: "${p1fr?.description.slice(0, 60)}..."`);
if (p1en?.description === p1fr?.description) { console.error('❌ EN identique au FR, traduction non appliquée ?'); errors++; }

// fallback: un id absent des traductions EN doit retomber sur le FR
const missing = getProjectById('999', 'en');
if (missing !== undefined) { console.error('❌ id inconnu devrait être undefined'); errors++; }

if (errors === 0) console.log('✅ toutes les vérifications passent');
else { console.error(`❌ ${errors} erreur(s)`); process.exit(1); }
