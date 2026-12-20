import { useTranslation } from 'react-i18next';
import { getImageUrl } from '../../utils/assetUtils';
import type { Project } from '../../types/Project';
import styles from '../../styles/pages/ProjectDetail.module.css';

interface Props {
  project: Project;
  /** Reçoit le bouton déclencheur, l'URL et l'alt (pour la lightbox). */
  onImageClick?: (trigger: HTMLElement, src: string, alt: string) => void;
}

export default function ProjectDetailGallery({ project, onImageClick }: Props) {
  const { t } = useTranslation();

  if (!project.gallery || project.gallery.length === 0) {
    return null;
  }

  return (
    <section className={styles.gallerySection}>
      <h2 className={styles.galleryTitle}>{t('projectDetail.gallery')}</h2>
      <div className={styles.gallery}>
        {project.gallery.map((image, index) => {
          const alt = t('projectDetail.galleryAlt', {
            title: project.title,
            index: index + 1,
          });
          return (
            // Vrai bouton par image : ouvrable au clavier, aria-label traduit.
            <button
              key={index}
              type="button"
              className={styles.galleryButton}
              onClick={(e) =>
                onImageClick?.(e.currentTarget, getImageUrl(image), alt)
              }
              aria-label={t('projectDetail.galleryZoom', {
                title: project.title,
                index: index + 1,
              })}
            >
              <img
                src={getImageUrl(image)}
                alt={alt}
                className={styles.galleryImage}
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
