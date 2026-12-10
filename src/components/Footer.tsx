import { ArrowUp, BookOpen, Facebook, Youtube } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { ContactInfo, Language } from '../types/portfolio';
import { isSafeHttpUrl } from '../utils/storage';

interface FooterProps {
  language: Language;
  contact: ContactInfo;
  onOpenGuide: () => void;
}

export default function Footer({
  language,
  contact,
  onOpenGuide,
}: FooterProps) {
  const t = UI_TEXT[language].footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B2240] py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl font-bold text-white">
              {t.brandTitle}
            </p>
            <p className="mt-1 text-sm font-medium text-blue-200">
              {t.brandSubtitle}
            </p>
            <p className="mt-1 text-sm text-blue-100/80">
              {t.institution} · {t.location}
            </p>
            <p className="mt-3 text-xs font-semibold tracking-wide text-blue-200">
              {t.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {contact.facebook && isSafeHttpUrl(contact.facebook) && (
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
            )}

            {contact.youtube && isSafeHttpUrl(contact.youtube) && (
              <a
                href={contact.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Youtube className="h-5 w-5" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {t.guideLink}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#0B2240] transition-colors hover:bg-[#DBEAFE]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {t.backToTop}
            </button>
          </div>
        </div>

        <div className="pt-6 text-center sm:text-left">
          <p className="text-xs text-blue-100/80">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
