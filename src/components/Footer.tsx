import { CLINIC_IMAGES, CLINIC_INFO, type PageRoute } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';
import { ClinicImage } from './ClinicImage';

interface FooterProps {
  surface?: 'white' | 'low';
  onNavigate: (route: PageRoute) => void;
  t: TranslationContent;
}

export function Footer({ surface = 'low', onNavigate, t }: FooterProps) {
  const bgClass = surface === 'white' ? 'bg-light-surface' : 'bg-light-surface-container-low';

  const links: Array<{ route: PageRoute; label: string }> = [
    { route: '/', label: t.footer.navLinks.home },
    { route: '/services', label: t.footer.navLinks.services },
    { route: '/rendez-vous', label: t.footer.navLinks.appointment },
    { route: '/a-propos', label: t.footer.navLinks.about },
    { route: '/contact', label: t.footer.navLinks.contact },
  ];

  return (
    <footer className={`${bgClass} border-t border-light-outline-variant py-gutter-xl`}>
      <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <ClinicImage
            src={CLINIC_IMAGES.logo}
            alt="Family Clinic"
            className="h-16 w-auto object-contain self-start"
            isLogo
          />
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm">
            {t.footer.description}
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-lg text-light-on-surface">{t.footer.navTitle}</p>
          {links.map((item) => (
            <a
              key={item.route}
              href={item.route}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.route);
              }}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-lg text-light-on-surface">{t.footer.contactTitle}</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">{t.footer.address}</p>
          <a
            href={CLINIC_INFO.phoneHref}
            dir="ltr"
            className="font-mono text-mono-md text-light-primary hover:underline tabular-nums self-start"
          >
            {CLINIC_INFO.phoneDisplay}
          </a>
          <a
            href={CLINIC_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-primary hover:underline self-start"
          >
            {t.footer.whatsappCta}
          </a>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-page-margin mt-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row justify-between gap-gutter-sm">
        <p className="font-body text-body-sm text-light-on-surface-variant">{t.footer.copyright}</p>
        <p className="font-body text-body-sm text-light-on-surface-variant">{t.footer.locationShort}</p>
      </div>
    </footer>
  );
}
