export interface Experience {
  id: string;
  /** Plage de dates, source de vérité ("2017 — 2020", "2026"). L'année de
   *  groupement/tri est l'année de DÉBUT, parsée depuis ce champ. */
  date: string;
  category: string;
  title: string;
  description: string;
}
