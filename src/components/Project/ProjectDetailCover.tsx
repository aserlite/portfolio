import { useTranslation } from 'react-i18next';
import { getImageUrl } from '../../utils/assetUtils';
import type { Project } from '../../types/Project';
import styles from '../../styles/pages/ProjectDetail.module.css';

interface Props {
  project: Project;
  /** Reçoit le bouton déclencheur (pour restituer le focus à la fermeture). */
  onClick?: (trigger: HTMLElement) => void;
}

export default function ProjectDetailCover({ project, onClick }: Props) {
  const { t } = useTranslation();

  return (
    <div className={styles.coverContainer}>
      {/* Vrai bouton : ouvrable au clavier (Entrée/Espace), aria-label traduit. */}
      <button
        type="button"
        className={styles.coverButton}
        onClick={(e) => onClick?.(e.currentTarget)}
        aria-label={t('projectDetail.coverZoom', { title: project.title })}
      >
        {/* Image LCP de la page projet : eager + fetchpriority high (pas de lazy) */}
        <img
          src={getImageUrl(project.coverImage)}
          alt={project.title}
          className={styles.coverImage}
          fetchPriority="high"
          decoding="async"
        />
      </button>
    </div>
  );
}
