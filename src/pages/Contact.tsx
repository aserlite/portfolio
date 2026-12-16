import { useTranslation } from 'react-i18next';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from '../styles/pages/Contact.module.css';

const EMAIL = 'arthurcuvillon691@gmail.com';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/aserlite' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arthur-cuvillon/' },
  { label: 'Instagram', href: 'https://www.instagram.com/arthur_cuvillon/' },
];

export default function Contact() {
  const { t } = useTranslation();

  usePageMeta({
    title: t('contact.metaTitle'),
    description: t('contact.metaDescription'),
  });

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.main}>
          <p className={styles.intro}>{t('contact.intro')}</p>

          <a href={`mailto:${EMAIL}`} className={styles.email}>
            {EMAIL}
          </a>

          <div className={styles.social}>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label={t('contact.socialAria', { label: link.label })}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <footer className={styles.footer}>
          <span>{t('contact.footerCopyright', { year: new Date().getFullYear() })}</span>
          <span>{t('contact.footerTagline')}</span>
        </footer>
      </div>
    </section>
  );
}
