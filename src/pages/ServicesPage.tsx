import { CLINIC_INFO, type PageRoute } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, options?: { preselectedService?: string }) => void;
  t: TranslationContent;
}

export function ServicesPage({ onNavigate, t }: ServicesPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface-container-low py-section-sm border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg text-light-primary">{t.services.kicker}</span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {t.services.title}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            {t.services.desc}
          </p>
        </div>
      </section>

      {/* Organized Medical Service Cards */}
      <section className="bg-light-surface py-section-sm lg:py-section">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {t.services.cards.map((card) => {
              if (card.isPlaceholder) {
                return (
                  <article
                    key={card.id}
                    className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-light-surface-container-low border border-dashed border-light-outline-variant"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                          {card.icon}
                        </span>
                      </div>
                      <header className="flex flex-col gap-gutter-xs">
                        <h2 className="font-title text-title-md text-light-on-surface">{card.title}</h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant">{card.subtitle}</p>
                      </header>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {card.description}
                      </p>
                    </div>
                    <span className="font-label text-label-sm text-light-secondary">
                      {card.placeholderFooter}
                    </span>
                  </article>
                );
              }

              return (
                <article
                  key={card.id}
                  className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant hover:border-brand-turquoise transition-colors duration-150"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="w-12 h-12 rounded-md bg-brand-turquoise-soft text-light-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        {card.icon}
                      </span>
                    </div>
                    <header className="flex flex-col gap-gutter-xs">
                      <h2 className="font-title text-title-md text-light-on-surface">{card.title}</h2>
                      <p className="font-body text-body-sm text-light-primary">{card.subtitle}</p>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {card.description}
                    </p>
                  </div>
                  <footer>
                    <a
                      href="/rendez-vous"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/rendez-vous', {
                          preselectedService: card.consultationValue,
                        });
                      }}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
                    >
                      <span>{card.actionLabel}</span>
                      <span className="material-symbols-outlined text-[18px] rtl:rotate-180" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="p-gutter-xl rounded-xl bg-brand-turquoise-tint border border-brand-turquoise-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-lg text-light-on-surface text-balance">
                {t.services.bottomCtaTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.services.bottomCtaDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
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
                <span>{t.services.bottomCtaBtn}</span>
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface border border-light-outline-variant text-light-secondary font-label text-label-lg hover:border-brand-turquoise hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span className="font-mono text-mono-md tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
