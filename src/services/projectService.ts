import projectsData from '../assets/data/projects.json';
import experiencesData from '../assets/data/experiences.json';
import enProjects from '../locales/en/projects.json';
import enExperiences from '../locales/en/experiences.json';
import type { Project } from '../types/Project';
import type { Experience } from '../types/Experience';

type Lang = string;

const isEn = (lang: Lang): boolean => lang.toLowerCase().startsWith('en');

export function getProjects(lang: Lang = 'fr'): Project[] {
  const base = [...(projectsData as Project[])];
  if (!isEn(lang)) return base.reverse();

  const translations = enProjects as Record<string, Partial<Project>>;
  return base
    .map((p) => ({ ...p, ...(translations[p.id] ?? {}) }))
    .reverse();
}

export function getProjectById(id: string, lang: Lang = 'fr'): Project | undefined {
  const base = (projectsData as Project[]).find((p) => p.id === id);
  if (!base) return undefined;
  if (!isEn(lang)) return base;

  const translations = enProjects as Record<string, Partial<Project>>;
  return { ...base, ...(translations[id] ?? {}) };
}

export function getExperiences(lang: Lang = 'fr'): Experience[] {
  const base = experiencesData as Experience[];
  if (!isEn(lang)) return base;

  const translations = enExperiences as Record<string, Partial<Experience>>;
  return base.map((e) => ({ ...e, ...(translations[e.id] ?? {}) }));
}
