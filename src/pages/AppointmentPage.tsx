import { useEffect, useState, type FormEvent } from 'react';
import { CLINIC_INFO, type PageRoute } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';

interface AppointmentPageProps {
  onNavigate: (route: PageRoute) => void;
  preselectedService?: string;
  t: TranslationContent;
}

interface SubmittedAppointment {
  patientName: string;
  patientPhone: string;
  consultationType: string;
  preferredDate: string;
  additionalMessage: string;
  submittedAt: string;
}

const SERVICE_VALUE_TO_INDEX: Record<string, number> = {
  'Consultation médicale familiale': 0,
  'Suivi médical & prévention': 1,
  'Orientation & bilan de santé': 2,
  'Autre demande (à préciser)': 3,
};

export function AppointmentPage({
  onNavigate,
  preselectedService,
  t,
}: AppointmentPageProps) {
  const initialIndex =
    preselectedService && preselectedService in SERVICE_VALUE_TO_INDEX
      ? SERVICE_VALUE_TO_INDEX[preselectedService]
      : 0;

  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [consultationIndex, setConsultationIndex] = useState(initialIndex);
  const [preferredDate, setPreferredDate] = useState('');
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [formError, setFormError] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedAppointment | null>(null);

  useEffect(() => {
    if (preselectedService && preselectedService in SERVICE_VALUE_TO_INDEX) {
      setConsultationIndex(SERVICE_VALUE_TO_INDEX[preselectedService]);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = patientName.trim();
    const cleanPhone = patientPhone.trim();
    const digitCount = cleanPhone.replace(/\D/g, '').length;

    if (!cleanName || digitCount < 6 || !preferredDate) {
      setFormError(true);
      return;
    }

    setFormError(false);
    const consultationLabel =
      t.appointment.fConsultOptions[consultationIndex] ?? t.appointment.fConsultOptions[0];

    const record: SubmittedAppointment = {
      patientName: cleanName,
      patientPhone: cleanPhone,
      consultationType: consultationLabel,
      preferredDate,
      additionalMessage: additionalMessage.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem('family_clinic_appointments');
      const existing: SubmittedAppointment[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        'family_clinic_appointments',
        JSON.stringify([record, ...existing].slice(0, 10)),
      );
    } catch {
      // Ignore storage errors in restricted environments
    }

    setSubmitted(record);
  };

  const handleReset = () => {
    setPatientName('');
    setPatientPhone('');
    setConsultationIndex(0);
    setPreferredDate('');
    setAdditionalMessage('');
    setFormError(false);
    setSubmitted(null);
  };

  return (
    <section className="flex-1 bg-light-surface-container-low py-section-sm lg:py-section">
      <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Form Column */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-light-primary">{t.appointment.kicker}</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {t.appointment.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {t.appointment.desc}
            </p>
          </div>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-lg"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                {/* Patient Name */}
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {t.appointment.fName}
                  </span>
                  <input
                    id="patient-name"
                    name="patientName"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={t.appointment.fNamePlaceholder}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-2 focus:ring-brand-turquoise-soft focus:outline-none"
                  />
                </label>

                {/* Phone Number */}
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {t.appointment.fPhone}
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined absolute start-3.5 text-light-secondary text-[20px] pointer-events-none"
                    >
                      call
                    </span>
                    <input
                      id="patient-phone"
                      name="patientPhone"
                      type="tel"
                      inputMode="tel"
                      dir="ltr"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder={t.appointment.fPhonePlaceholder}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface ps-11 pe-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-2 focus:ring-brand-turquoise-soft focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                {/* Requested Consultation */}
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {t.appointment.fConsult}
                  </span>
                  <select
                    id="consultation-type"
                    name="consultationType"
                    required
                    value={consultationIndex}
                    onChange={(e) => setConsultationIndex(Number(e.target.value))}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-brand-turquoise-soft focus:outline-none"
                  >
                    {t.appointment.fConsultOptions.map((optionLabel, idx) => (
                      <option key={optionLabel} value={idx}>
                        {optionLabel}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Preferred Date */}
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {t.appointment.fDate}
                  </span>
                  <input
                    id="preferred-date"
                    name="preferredDate"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-brand-turquoise-soft focus:outline-none"
                  />
                </label>
              </div>

              {/* Additional Message */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  {t.appointment.fMsg}
                </span>
                <textarea
                  id="additional-message"
                  name="additionalMessage"
                  rows={4}
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder={t.appointment.fMsgPlaceholder}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-2 focus:ring-brand-turquoise-soft focus:outline-none"
                />
              </label>

              {formError && (
                <div
                  role="alert"
                  className="p-gutter-md rounded-md bg-light-error-container text-light-on-error-container font-body text-body-sm"
                >
                  {t.appointment.fError}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {t.appointment.fPrivacy}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    send
                  </span>
                  <span>{t.appointment.fSubmit}</span>
                </button>
              </div>
            </form>
          ) : (
            <div
              role="status"
              className="p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface border-2 border-brand-turquoise flex flex-col gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-brand-turquoise-soft text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {t.appointment.confTitle}
                  </h2>
                  <p className="font-body text-body-sm text-light-primary">
                    {t.appointment.confSubtitle}
                  </p>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.appointment.confDesc}
              </p>

              <div className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.appointment.confPatient}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface font-semibold">
                    {submitted.patientName}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.appointment.confPhone}
                  </span>
                  <p dir="ltr" className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {submitted.patientPhone}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.appointment.confConsult}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface">
                    {submitted.consultationType}
                  </p>
                </div>
                <div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {t.appointment.confDate}
                  </span>
                  <p dir="ltr" className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {submitted.preferredDate}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-lg text-light-secondary hover:border-brand-turquoise hover:text-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.appointment.confAnother}</span>
                </button>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="font-label text-label-lg text-light-primary hover:underline"
                >
                  {t.appointment.confBackHome}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Right Info Column */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">
              {t.appointment.directTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.appointment.directDesc}
            </p>
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-center justify-between p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-brand-turquoise transition-colors duration-150"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    call
                  </span>
                  <span dir="ltr" className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-primary">
                  {t.appointment.callAction}
                </span>
              </a>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-gutter-md rounded-lg bg-brand-turquoise-tint border border-brand-turquoise-soft hover:border-brand-turquoise transition-colors duration-150"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    chat
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface">
                    {t.appointment.whatsappTitle}
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-primary">
                  {t.appointment.whatsappAction}
                </span>
              </a>
            </div>
          </div>

          <div className="p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-brand-turquoise" aria-hidden="true">
                location_on
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                {t.appointment.addressTitle}
              </h3>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.appointment.addressValue}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs">
              {t.appointment.hoursNote}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
