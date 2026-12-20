import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { getExperiences } from '../services/projectService';
import styles from '../styles/components/ExperienceList.module.css';

// Année de DÉBUT extraite de la plage `date` ("2017 — 2020" → 2017, "2026" → 2026).
// `date` est la source de vérité (le champ `year` redondant a été supprimé) :
// groupement et tri se font sur l'année de début, pour qu'une expérience en
// cours ("2024 — 2027") ne soit plus classée sous une année future ("2027").
function startYear(date: string): number {
  const m = date.match(/\d{4}/);
  return m ? parseInt(m[0], 10) : 0;
}

export default function ExperienceList() {
  const { i18n } = useTranslation();

  const lang = i18n.language;

  const { grouped, sortedYears } = useMemo(() => {
    const experiences = getExperiences(lang);
    const grouped = experiences.reduce(
      (acc, exp) => {
        const y = String(startYear(exp.date));
        if (!acc[y]) acc[y] = [];
        acc[y].push(exp);
        return acc;
      },
      {} as Record<string, typeof experiences>
    );
    const sortedYears = Object.keys(grouped).sort(
      (a, b) => parseInt(b) - parseInt(a)
    );
    return { grouped, sortedYears };
  }, [lang]);

  return (
    <div className={styles.container}>
      {sortedYears.map((year) => (
        <div key={year} className={styles.yearBlock}>
          <div className={styles.yearColumn}>
            <h2 className={styles.yearTitle}>{year}</h2>
          </div>

          <div className={styles.itemsColumn}>
            {grouped[year].map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemDate}>
                    {item.date} — {item.category}
                  </span>
                </div>

                <h3 className={styles.itemTitle}>{item.title}</h3>

                <div className={styles.itemDesc}>{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
