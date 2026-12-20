import { useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import styles from '../../styles/pages/ProjectDetail.module.css';

export interface LightboxImage {
  src: string;
  alt: string;
}

interface Props {
  image: LightboxImage;
  onClose: () => void;
  /** Déclencheur (bouton cover / vignette) à refocus à la fermeture. */
  triggerRef: RefObject<HTMLElement | null>;
}

export default function Lightbox({ image, onClose, triggerRef }: Props) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Scroll lock + focus initial sur « Fermer » + piège Tab + Escape.
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      // Piège de focus : Tab/Shift+Tab cyclent dans la modale uniquement.
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  // Restitution du focus au déclencheur au démontage (fermeture).
  // Le déclencheur est mémorisé AVANT l'ouverture : le capturer ici
  // (montage de cette instance) est équivalent et satisfait exhaustive-deps.
  useEffect(() => {
    const trigger = triggerRef.current;
    return () => {
      trigger?.focus();
    };
  }, [triggerRef]);

  return createPortal(
    <div
      ref={dialogRef}
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
    >
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.alt} className={styles.modalImage} />
        <button
          ref={closeRef}
          type="button"
          className={styles.modalClose}
          onClick={onClose}
          aria-label={t('projectDetail.closeModal')}
        >
          &times;
        </button>
      </div>
    </div>,
    document.body
  );
}
