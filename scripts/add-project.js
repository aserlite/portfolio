import fs from 'fs';
import path from 'path';
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectsPath = path.resolve(
  __dirname,
  '../src/assets/data/projects.json'
);
const enProjectsPath = path.resolve(
  __dirname,
  '../src/locales/en/projects.json'
);
const publicDir = path.resolve(__dirname, '../public');

// Cover obligatoire : redemande tant que le fichier n'existe pas dans public/.
async function askCover(rl) {
  for (;;) {
    const answer = await rl.question(
      'Image de couverture (obligatoire, ex: projet.webp) : '
    );
    const trimmed = answer.trim();
    if (!trimmed) {
      console.log('Erreur : la cover est obligatoire.');
      continue;
    }
    const coverPath = trimmed.startsWith('/')
      ? trimmed
      : `/images/projects/${trimmed}`;
    if (!fs.existsSync(path.join(publicDir, coverPath))) {
      console.log(`Erreur : fichier introuvable : public${coverPath}`);
      continue;
    }
    if (!coverPath.endsWith('.webp')) {
      console.log('Attention : le site utilise des images WebP.');
    }
    return coverPath;
  }
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    console.log("\n--- Ajout d'un nouveau projet ---");

    if (!fs.existsSync(projectsPath)) {
      throw new Error(`projects.json introuvable : ${projectsPath}`);
    }

    const projects = JSON.parse(fs.readFileSync(projectsPath, 'utf-8'));
    const numericIds = projects.map((p) => {
      const parsed = parseInt(p.id, 10);
      return isNaN(parsed) ? 0 : parsed;
    });
    const nextId = (Math.max(0, ...numericIds) + 1).toString();

    const title = await rl.question('Titre du projet : ');
    if (!title.trim()) {
      console.log('Erreur : le titre ne peut pas être vide.');
      return;
    }

    const description = await rl.question('Description : ');

    const tagsInput = await rl.question(
      'Tags (séparés par des virgules, ex: Web, Video) : '
    );
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const coverImage = await askCover(rl);

    const github = await rl.question('Lien GitHub (optionnel) : ');
    const live = await rl.question('Lien Live (optionnel) : ');

    const newProject = {
      id: nextId,
      title: title.trim(),
      description: description.trim(),
      tags,
      coverImage,
      links: {
        ...(github.trim() ? { github: github.trim() } : {}),
        ...(live.trim() ? { live: live.trim() } : {}),
      },
      gallery: [],
    };

    projects.push(newProject);
    fs.writeFileSync(
      projectsPath,
      JSON.stringify(projects, null, 2) + '\n',
      'utf-8'
    );

    // Entrée EN systématique : copie FR identique (le JSON ne permet pas de
    // commentaires « TODO: translate »). npm run check:i18n échoue tant que
    // l'entrée EN est absente — penser à la traduire.
    const enProjects = JSON.parse(fs.readFileSync(enProjectsPath, 'utf-8'));
    enProjects[nextId] = {
      title: newProject.title,
      description: newProject.description,
    };
    fs.writeFileSync(
      enProjectsPath,
      JSON.stringify(enProjects, null, 2) + '\n',
      'utf-8'
    );

    console.log(`\n🎉 Projet "${newProject.title}" ajouté (id ${nextId}).`);
    console.log(`  FR : ${projectsPath}`);
    console.log(`  EN : ${enProjectsPath} (copie FR — PENSEZ À TRADUIRE)`);
  } catch (err) {
    console.error("Une erreur est survenue lors de l'ajout du projet :", err);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
