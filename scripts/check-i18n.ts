import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Vérifications i18n + intégrité des contenus, exécutables via :
//   node --experimental-strip-types scripts/check-i18n.ts   (Node >= 22.6)
// Autonome volontairement : n'importe PAS src/services/projectService.ts
// (imports JSON sans attributs + extensionless, inexécutables sous Node ESM).
// Limite connue : les clés dynamiques en template literals t(`...`) ne sont
// pas scannées (aucun cas actuel) ; t(variable) est couvert via labelKey.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');

function readJson(relPath: string): unknown {
  return JSON.parse(fs.readFileSync(path.join(root, relPath), 'utf-8'));
}

function get(obj: unknown, key: string): unknown {
  return key
    .split('.')
    .reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], obj);
}

function flattenKeys(obj: unknown, prefix = ''): string[] {
  const out: string[] = [];
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
      out.push(...flattenKeys(v, key));
    } else {
      out.push(key);
    }
  }
  return out;
}

let errors = 0;
function error(msg: string): void {
  console.error(`❌ ${msg}`);
  errors++;
}

// 1. Clés t('...') et labelKey: '...' utilisées dans src/
const files: string[] = [];
(function walk(dir: string): void {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.tsx?$/.test(entry.name)) files.push(p);
  }
})(srcDir);

const usedKeys = new Set<string>();
for (const f of files) {
  const code = fs.readFileSync(f, 'utf-8');
  for (const m of code.matchAll(/\bt\(\s*'([^']+)'/g)) usedKeys.add(m[1]);
  for (const m of code.matchAll(/labelKey:\s*'([^']+)'/g)) usedKeys.add(m[1]);
}

const fr = readJson('src/locales/fr/translation.json');
const en = readJson('src/locales/en/translation.json');
const frKeys = flattenKeys(fr);
const enKeys = flattenKeys(en);

// 2. Chaque clé utilisée doit exister en FR et en EN
for (const key of usedKeys) {
  if (get(fr, key) === undefined) error(`clé utilisée absente en FR: ${key}`);
  if (get(en, key) === undefined) error(`clé utilisée absente en EN: ${key}`);
}

// 3. Parité FR/EN des fichiers de traduction
for (const key of frKeys) {
  if (!enKeys.includes(key)) error(`clé FR sans équivalent EN: ${key}`);
}
for (const key of enKeys) {
  if (!frKeys.includes(key)) error(`clé EN sans équivalent FR: ${key}`);
}

// 4. Clés orphelines (définies mais jamais utilisées) — avertissement non bloquant
const orphans = frKeys.filter((k) => !usedKeys.has(k));
if (orphans.length > 0) {
  console.warn(
    `⚠️  ${orphans.length} clé(s) orpheline(s): ${orphans.join(', ')}`
  );
}

console.log(
  `🔑 ${usedKeys.size} clés t() scannées | ${frKeys.length} clés FR / ${enKeys.length} clés EN`
);

// 5. Contenus : couverture EN + champs requis (fallback FR silencieux = erreur)
interface IdEntry {
  id: string;
  [key: string]: unknown;
}

function checkContent(
  label: string,
  frRel: string,
  enRel: string,
  required: string[]
): void {
  const frData = readJson(frRel) as IdEntry[];
  const enData = readJson(enRel) as Record<string, Record<string, unknown>>;
  const frIds = frData.map((e) => e.id);
  const enIds = Object.keys(enData);

  for (const id of frIds) {
    if (!(id in enData)) {
      error(
        `${label}: entrée EN manquante pour l'id ${id} (fallback FR silencieux)`
      );
    }
  }
  for (const id of enIds) {
    if (!frIds.includes(id))
      error(`${label}: entrée EN orpheline pour l'id ${id}`);
  }
  for (const entry of frData) {
    for (const field of required) {
      if (entry[field] === undefined) {
        error(
          `${label}: champ requis "${field}" manquant sur l'id ${entry.id}`
        );
      }
    }
  }
  console.log(
    `📁 ${label}: FR=${frData.length} entrées, EN=${enIds.length} traductions`
  );
}

checkContent(
  'projets',
  'src/assets/data/projects.json',
  'src/locales/en/projects.json',
  ['id', 'title', 'description', 'tags', 'coverImage', 'gallery', 'links']
);
checkContent(
  'expériences',
  'src/assets/data/experiences.json',
  'src/locales/en/experiences.json',
  ['id', 'year', 'date', 'category', 'title', 'description']
);

if (errors === 0) {
  console.log('✅ toutes les vérifications passent');
} else {
  console.error(`❌ ${errors} erreur(s)`);
  process.exit(1);
}
