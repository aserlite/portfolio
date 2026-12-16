import { useTranslation } from 'react-i18next';
import type { Project } from '../../types/Project';
import DescriptionFormatter from './DescriptionFormatter';
import styles from '../../styles/pages/ProjectDetail.module.css';

interface Props {
  project: Project;
}

export default function ProjectDetailContent({ project }: Props) {
  const { t } = useTranslation();

  return (
    <div className={styles.content}>
      <DescriptionFormatter description={project.description} />

      <div className={styles.actions}>
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.actionBtn} ${styles.btnGhost}`}
          >
            {t('projectDetail.sourceCode')}
          </a>
        )}
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.actionBtn} ${styles.btnPrimary}`}
          >
            {t('projectDetail.live')}
          </a>
        )}
      </div>
    </div>
  );
}
