import {
  ArrowRight,
  BookOpen,
  Camera,
  Download,
  FileText,
  Globe,
  Mail,
  RotateCcw,
  Upload,
  User,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ChangeEvent, useRef, useState } from 'react';
import { UI_TEXT } from '../data/translations';
import { Language, PortfolioState } from '../types/portfolio';
import {
  downloadVerifiedCvSummary,
  readFileAsDataUrl,
} from '../utils/storage';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  state: PortfolioState;
  onUpdatePortrait: (url: string | null) => void;
  onUpdateCv: (dataUrl: string | null, fileName: string | null) => void;
  onOpenGuide: () => void;
}

export default function HeroSection({
  language,
  onChangeLanguage,
  state,
  onUpdatePortrait,
  onUpdateCv,
  onOpenGuide,
}: HeroSectionProps) {
  const t = UI_TEXT[language].hero;
  const photoInputRef = useRef<HTMLInputElement>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please choose a valid image file (JPG, PNG, WebP).');
      return;
    }
    try {
      setPhotoError(null);
      const dataUrl = await readFileAsDataUrl(file);
      onUpdatePortrait(dataUrl);
    } catch {
      setPhotoError('Unable to read image file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onUpdateCv(dataUrl, file.name);
    } finally {
      e.target.value = '';
    }
  };

  return (
    <section
      id="home"
      className="border-b border-[#D8E4F3] bg-gradient-to-b from-white via-[#F4F8FD] to-[#EBF3FE] pt-6 pb-14 sm:pt-8 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Utility Strip: Language Toggle & Owner Edit Guide */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D8E4F3] pb-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <Globe className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <span>{language === 'en' ? 'Language' : 'ভাষা'}:</span>
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-lg border border-[#D8E4F3] bg-white p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`min-h-[32px] rounded-md px-3 text-xs font-semibold transition-colors ${
                  language === 'en'
                    ? 'bg-[#0B2240] text-white'
                    : 'text-slate-600 hover:text-[#0B2240]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('bn')}
                className={`min-h-[32px] rounded-md px-3 text-xs font-semibold transition-colors ${
                  language === 'bn'
                    ? 'bg-[#0B2240] text-white'
                    : 'text-slate-600 hover:text-[#0B2240]'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D8E4F3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B2240] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {t.guideButton}
          </button>
        </div>

        {/* Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-base font-semibold text-[#1D4ED8] sm:text-lg">
              {t.greeting}
            </p>

            <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#0B2240] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {t.name}
            </h1>
            <p className="mt-1.5 text-lg font-semibold text-slate-500">
              {language === 'en' ? 'আবুল মনসুর' : 'Abul Monsur'}
            </p>

            <div className="mt-5 space-y-1">
              <p className="font-display text-lg font-bold text-[#0B2240] sm:text-xl">
                {t.title}
              </p>
              <p className="text-base font-medium text-slate-700">
                {t.institution} · {t.location}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-y border-[#D8E4F3] py-5">
              <p className="text-base font-semibold leading-relaxed text-[#0B2240] sm:text-[17px]">
                &ldquo;{t.taglineEn}&rdquo;
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#153A6B] sm:text-base">
                &ldquo;{t.taglineBn}&rdquo;
              </p>
            </div>

            {/* 4 Requested Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#0B2240] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                {t.btnAbout}
              </a>

              <a
                href="#resources"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                {t.btnExplore}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#B8CEE9] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.btnCv}
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#B8CEE9] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t.btnContact}
              </a>
            </div>
          </motion.div>

          {/* Right Side: Replaceable Profile Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#D8E4F3] bg-white p-3 shadow-sm lg:h-full lg:min-h-[430px] lg:max-w-none">
              <div className="relative flex h-[390px] w-full flex-col overflow-hidden rounded-[18px] bg-[#EBF3FE] sm:h-[430px] lg:h-full">
                {state.portraitUrl ? (
                  <img
                    src={state.portraitUrl}
                    alt="Abul Monsur — Assistant Teacher (Mathematics)"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2240] via-[#153A6B] to-[#1D4ED8] px-6 text-center text-white">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/30 bg-white/10">
                      <User className="h-12 w-12 text-blue-100" aria-hidden="true" />
                    </div>
                    <p className="font-display mt-5 text-lg font-bold text-white">
                      {t.photoPlaceholderTitle}
                    </p>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-blue-100">
                      {t.photoPlaceholderHint}
                    </p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-[#061529]/85 via-[#061529]/50 to-transparent p-4 pt-12">
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#0B2240] shadow-sm transition-colors hover:bg-[#DBEAFE]"
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.uploadPhoto}
                  </button>

                  {state.portraitUrl && (
                    <button
                      type="button"
                      onClick={() => onUpdatePortrait(null)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.usePlaceholder}
                    </button>
                  )}
                </div>
              </div>

              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
                aria-label="Upload portrait photo"
              />
            </div>

            {photoError && (
              <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
                {photoError}
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Replaceable CV Upload & Download Modal */}
      {cvModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/75 p-4 backdrop-blur-sm"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2
                id="cv-modal-title"
                className="font-display text-lg font-bold text-[#0B2240]"
              >
                {language === 'bn' ? 'সিভি ডাউনলোড ও আপলোড' : 'Download or Replace CV'}
              </h2>
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2240] text-white">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0B2240]">
                      {state.cvFileName
                        ? state.cvFileName
                        : 'Abul-Monsur-CV-Summary.txt'}
                    </p>
                    <p className="text-xs text-slate-600">
                      {state.cvFileName
                        ? 'Custom uploaded CV file ready'
                        : 'Verified summary generated from your profile data'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => downloadVerifiedCvSummary(state)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B2240] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {state.cvFileName
                    ? language === 'bn'
                      ? 'আপলোড করা সিভি ডাউনলোড করুন'
                      : 'Download Uploaded CV'
                    : language === 'bn'
                    ? 'সিভি সারসংক্ষেপ ডাউনলোড করুন'
                    : 'Download Verified CV Summary'}
                </button>

                <button
                  type="button"
                  onClick={() => cvInputRef.current?.click()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#B8CEE9] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B2240] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  {state.cvFileName
                    ? language === 'bn'
                      ? 'নতুন সিভি ফাইল প্রতিস্থাপন করুন'
                      : 'Replace CV File (PDF / DOC)'
                    : language === 'bn'
                    ? 'নিজস্ব সিভি ফাইল আপলোড করুন'
                    : 'Upload Custom CV File (PDF / DOC)'}
                </button>

                {state.cvFileName && (
                  <button
                    type="button"
                    onClick={() => onUpdateCv(null, null)}
                    className="min-h-[40px] text-xs font-semibold text-slate-500 hover:text-rose-600"
                  >
                    Remove Custom CV &amp; Use Verified Summary
                  </button>
                )}
              </div>

              <input
                ref={cvInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleCvUpload}
                className="sr-only"
                aria-label="Upload CV file"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
