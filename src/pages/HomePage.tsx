import { CLINIC_IMAGES, CLINIC_INFO, type PageRoute } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';
import { ClinicImage } from '../components/ClinicImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  t: TranslationContent;
}

export function HomePage({ onNavigate, t }: HomePageProps) {
  const whyIcons = ['favorite', 'verified', 'location_city', 'chat'];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface py-gutter-lg lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg items-start">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-brand-turquoise-tint border border-brand-turquoise-soft">
              <span className="material-symbols-outlined text-brand-turquoise text-[18px]" aria-hidden="true">
                verified_user
              </span>
              <span className="font-label text-label-sm text-light-primary">
                <span className="sm:hidden">{t.home.heroBadgeMobile}</span>
                <span className="hidden sm:inline">{t.home.heroBadge}</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {t.home.heroTitle}
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {t.home.heroSubtitle}
            </p>

            {/* Mobile-only Hero Image placement matching Mobile Stitch layout */}
            <div className="lg:hidden w-full rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.hero}
                alt={t.home.heroImgAlt}
                className="w-full aspect-[16/10] object-cover"
                fallbackLabel="Family Clinic — Boufarik"
                fallbackIcon="local_hospital"
              />
            </div>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
              <a
                href="/rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/rendez-vous');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 lg:py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>{t.home.heroCtaPrimary}</span>
              </a>

              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface border border-light-outline-variant text-light-secondary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-surface-container-low hover:border-brand-turquoise hover:text-light-primary whitespace-nowrap shrink-0"
              >
                <span>{t.home.heroCtaSecondary}</span>
              </a>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface border border-light-outline-variant text-light-secondary font-label text-label-lg hover:border-brand-turquoise hover:text-light-primary whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>{t.home.heroWhatsapp}</span>
              </a>
            </div>

            {/* Practical Quick Info Bar */}
            <div className="w-full pt-gutter-md border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-brand-turquoise text-[20px]" aria-hidden="true">
                  location_on
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {t.home.infoAddress}
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-brand-turquoise text-[20px]" aria-hidden="true">
                  call
                </span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  dir="ltr"
                  className="font-mono text-mono-md text-light-on-surface hover:text-light-primary tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Desktop Hero Image */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ClinicImage
                src={CLINIC_IMAGES.hero}
                alt={t.home.heroImgAlt}
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Family Clinic — Boufarik"
                fallbackIcon="local_hospital"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction to Family Clinic */}
      <section className="bg-light-surface-container-low py-section-sm lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface">
              <ClinicImage
                src={CLINIC_IMAGES.familyCare}
                alt={t.home.introImgAlt}
                className="w-full aspect-[4/3] object-cover"
                fallbackLabel="Cabinet Médical Dr Messad"
                fallbackIcon="family_restroom"
              />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg text-light-primary">{t.home.introKicker}</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              {t.home.introTitle}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {t.home.introP1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              {t.home.introP2}
            </p>
            <div className="pt-gutter-sm">
              <a
                href="/a-propos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/a-propos');
                }}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
              >
                <span>{t.home.introLink}</span>
                <span className="material-symbols-outlined text-[18px] rtl:rotate-180" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Services Overview */}
      <section className="bg-light-surface py-section-sm lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-lg text-light-primary">{t.home.servicesKicker}</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                {t.home.servicesTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.home.servicesSubtitle}
              </p>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline shrink-0"
            >
              <span>{t.home.servicesAll}</span>
              <span className="material-symbols-outlined text-[18px] rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {/* Service Card 1 */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:border-brand-turquoise">
              <div className="w-12 h-12 rounded-md bg-brand-turquoise-soft text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  stethoscope
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {t.home.servicesCards[0].title}
                </h3>
                <p className="font-body text-body-sm text-light-primary">
                  {t.home.servicesCards[0].subtitle}
                </p>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.home.servicesCards[0].description}
              </p>
            </article>

            {/* Service Card 2 */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:border-brand-turquoise">
              <div className="w-12 h-12 rounded-md bg-brand-turquoise-soft text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  health_and_safety
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {t.home.servicesCards[1].title}
                </h3>
                <p className="font-body text-body-sm text-light-primary">
                  {t.home.servicesCards[1].subtitle}
                </p>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.home.servicesCards[1].description}
              </p>
            </article>

            {/* Service Card 3 (Editable Placeholder) */}
            <article className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface border border-dashed border-light-outline-variant transition-transform duration-150 ease-out hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  edit_note
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {t.home.servicesCards[2].title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {t.home.servicesCards[2].subtitle}
                </p>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.home.servicesCards[2].description}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Our Clinic */}
      <section className="bg-light-surface-container-low py-section-sm lg:py-section border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-lg text-light-primary">{t.home.whyKicker}</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              {t.home.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {t.home.whyCards.map((card, index) => (
              <div
                key={card.title}
                className="p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-brand-turquoise text-[28px]" aria-hidden="true">
                  {whyIcons[index]}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">{card.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA & Contact Band */}
      <section className="bg-light-surface py-section-sm lg:py-section">
        <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-7 p-gutter-xl rounded-xl bg-light-primary text-light-on-primary flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-lg text-brand-turquoise-soft">{t.home.ctaKicker}</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
                {t.home.ctaTitle}
              </h2>
              <p className="font-body text-body-lg text-brand-turquoise-tint max-w-prose text-pretty">
                {t.home.ctaDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="/rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/rendez-vous');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface text-light-primary font-label text-label-lg hover:bg-brand-turquoise-soft transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>{t.home.ctaBtn}</span>
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full border border-brand-turquoise-soft text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  chat
                </span>
                <span>{t.home.ctaWhatsapp}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-light-on-surface">{t.home.locTitle}</h3>
              <ul className="flex flex-col gap-gutter-md">
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-[20px] mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">{t.home.addressLabel}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">{t.home.addressFull}</p>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-[20px] mt-0.5" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">{t.home.phoneLabel}</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      dir="ltr"
                      className="font-mono text-mono-md text-light-primary hover:underline tabular-nums inline-block"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-[20px] mt-0.5" aria-hidden="true">
                    schedule
                  </span>
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">{t.home.hoursLabel}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{t.home.hoursValue}</p>
                  </div>
                </li>
              </ul>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline self-start"
            >
              <span>{t.home.locLink}</span>
              <span className="material-symbols-outlined text-[18px] rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
