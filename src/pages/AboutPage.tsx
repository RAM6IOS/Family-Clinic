import { CLINIC_IMAGES, type PageRoute } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';
import { ClinicImage } from '../components/ClinicImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  t: TranslationContent;
}

export function AboutPage({ onNavigate, t }: AboutPageProps) {
  return (
    <>
      {/* Clinic Introduction */}
      <section className="bg-light-surface-container-low py-section-sm lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg text-light-primary">{t.about.kicker}</span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {t.about.title}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            {t.about.desc}
          </p>
        </div>
      </section>

      {/* Dr Messad Profile Section */}
      <section className="bg-light-surface py-section-sm lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.drPortrait}
                alt={t.about.docImgAlt}
                className="w-full aspect-[3/4] object-cover"
                fallbackLabel="Dr Messad"
                fallbackIcon="person"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-light-primary">{t.about.docRole}</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {t.about.docName}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {t.about.docBio}
            </p>
            <div className="p-gutter-lg rounded-lg bg-light-surface-container-low border border-dashed border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-secondary">
                {t.about.docQualificationsTitle}
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.about.docQualificationsDesc}
              </p>
            </div>
            <div className="pt-gutter-sm">
              <a
                href="/rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/rendez-vous');
                }}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>{t.about.docCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Philosophy */}
      <section className="bg-light-surface-container-low py-section-sm lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-lg text-light-primary">{t.about.philKicker}</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              {t.about.philTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {t.about.philCards.map((card) => (
              <article
                key={card.title}
                className="p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-brand-turquoise text-[28px]" aria-hidden="true">
                  {card.icon}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">{card.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Environment */}
      <section className="bg-light-surface py-section-sm lg:py-section">
        <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-light-primary">{t.about.envKicker}</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              {t.about.envTitle}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {t.about.envDesc}
            </p>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline self-start"
            >
              <span>{t.about.envLink}</span>
              <span className="material-symbols-outlined text-[18px] rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.environment}
                alt={t.about.envImgAlt}
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Family Clinic — Boufarik"
                fallbackIcon="apartment"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
