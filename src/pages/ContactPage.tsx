import { CLINIC_INFO } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';

interface ContactPageProps {
  t: TranslationContent;
}

export function ContactPage({ t }: ContactPageProps) {
  return (
    <section className="flex-1 bg-light-surface-container-low py-section-sm lg:py-section">
      <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-lg text-light-primary">{t.contact.kicker}</span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            {t.contact.title}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {t.contact.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Address */}
            <div className="p-gutter-lg rounded-xl bg-light-surface border border-light-outline-variant flex items-start gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-brand-turquoise-soft text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  location_on
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {t.contact.addressTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.contact.addressValue}
                </p>
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="p-gutter-lg rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-12 h-12 rounded-md bg-brand-turquoise-soft text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    call
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {t.contact.phoneTitle}
                  </h2>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    dir="ltr"
                    className="font-mono text-mono-md text-light-primary hover:underline tabular-nums self-start"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    call
                  </span>
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-brand-turquoise-tint border border-brand-turquoise-soft text-light-primary font-label text-label-lg hover:bg-brand-turquoise-soft transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Working Hours (Editable Placeholder) */}
            <div className="p-gutter-lg rounded-xl bg-light-surface border border-dashed border-light-outline-variant flex items-start gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  schedule
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-surface">
                  {t.contact.hoursTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.contact.hoursMain}
                </p>
                <p className="font-body text-body-sm text-light-secondary">{t.contact.hoursSub}</p>
              </div>
            </div>
          </div>

          {/* Google Maps Location Card */}
          <div className="lg:col-span-7 p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface border border-light-outline-variant flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md flex-wrap">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {t.contact.mapTitle}
                </h2>
                <span className="font-label text-label-sm text-light-primary">
                  {t.contact.mapBadge}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.contact.mapLandmark}
              </p>
            </div>

            {/* Visual Map Card (offline-safe & clean) */}
            <div className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low min-h-[300px] flex flex-col items-center justify-center p-gutter-xl text-center gap-gutter-md">
              <div className="w-16 h-16 rounded-full bg-brand-turquoise-soft text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  pin_drop
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs max-w-md">
                <p className="font-title text-title-md text-light-on-surface">
                  {t.contact.mapClinicName}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.contact.mapAddress}
                </p>
              </div>
              <a
                href={CLINIC_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  map
                </span>
                <span>{t.contact.mapBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
