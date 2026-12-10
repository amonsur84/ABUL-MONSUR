import { Briefcase, Building2 } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language } from '../types/portfolio';

interface ExperienceSectionProps {
  language: Language;
}

export default function ExperienceSection({
  language,
}: ExperienceSectionProps) {
  const t = UI_TEXT[language].experience;

  return (
    <section
      id="experience"
      className="border-b border-[#D8E4F3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1D4ED8]">{t.kicker}</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B2240] sm:text-4xl">
            {t.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Highlighted Experience Counter */}
          <div className="flex flex-col justify-center rounded-3xl bg-[#0B2240] p-8 text-white shadow-sm lg:col-span-5 lg:p-10">
            <p className="font-display text-5xl font-extrabold tracking-tight tabular-nums text-white sm:text-6xl">
              {t.counterValue}
            </p>
            <p className="mt-3 text-lg font-semibold text-blue-100 sm:text-xl">
              {t.counterLabel}
            </p>
          </div>

          {/* Current Position & Institution */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-3xl border border-[#D8E4F3] bg-[#F4F8FD] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  {t.positionLabel}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-bold text-[#0B2240]">
                  {t.positionValue}
                </h3>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#D8E4F3] bg-[#F4F8FD] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  {t.institutionLabel}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-bold text-[#0B2240]">
                  {t.institutionValue}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
