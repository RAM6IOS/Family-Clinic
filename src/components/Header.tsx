import { useState } from 'react';
import { CLINIC_IMAGES, type Language, type PageRoute } from '../constants/clinic';
import type { TranslationContent } from '../i18n/translations';
import { ClinicImage } from './ClinicImage';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationContent;
}

export function Header({
  currentRoute,
  onNavigate,
  language,
  onLanguageChange,
  t,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ route: PageRoute; label: string }> = [
    { route: '/', label: t.nav.home },
    { route: '/services', label: t.nav.services },
    { route: '/a-propos', label: t.nav.about },
    { route: '/contact', label: t.nav.contact },
  ];

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-page-margin h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <ClinicImage
            src={CLINIC_IMAGES.logo}
            alt={t.nav.brandAlt}
            className="h-12 lg:h-14 w-auto object-contain"
            isLogo
          />
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-gutter-xl">
          {navItems.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={
                  isActive
                    ? 'font-label text-label-lg text-light-primary border-b-2 border-brand-turquoise py-1 whitespace-nowrap shrink-0'
                    : 'font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant p-0.5 lg:p-1"
          >
            {(['fr', 'ar', 'en'] as const).map((langOption) => {
              const active = language === langOption;
              return (
                <button
                  key={langOption}
                  type="button"
                  onClick={() => onLanguageChange(langOption)}
                  aria-pressed={active}
                  className={
                    active
                      ? 'px-2 lg:px-2.5 py-0.5 lg:py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer'
                      : 'px-2 lg:px-2.5 py-0.5 lg:py-1 rounded-full font-label text-label-sm text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer'
                  }
                >
                  {langOption.toUpperCase()}
                </button>
              );
            })}
          </div>

          <a
            href="/rendez-vous"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/rendez-vous');
            }}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              calendar_month
            </span>
            <span>{t.nav.cta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-secondary border border-light-outline-variant hover:bg-brand-turquoise-soft hover:text-light-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-gutter-md">
          <nav className="flex flex-col gap-gutter-xs">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={
                    isActive
                      ? 'px-gutter-md py-2.5 rounded-md bg-brand-turquoise-tint font-label text-label-lg text-light-primary'
                      : 'px-gutter-md py-2.5 rounded-md font-label text-label-lg text-light-secondary hover:bg-light-surface-container-low'
                  }
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/rendez-vous"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/rendez-vous');
              }}
              className="mt-2 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                calendar_month
              </span>
              <span>{t.nav.ctaMobile}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
