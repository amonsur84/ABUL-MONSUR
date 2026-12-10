import { GraduationCap } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { Language, QualificationItem } from '../types/portfolio';

interface QualificationsSectionProps {
  language: Language;
  qualifications: QualificationItem[];
}

export default function QualificationsSection({
  language,
  qualifications,
}: QualificationsSectionProps) {
  const t = UI_TEXT[language].qualifications;

  return (
    <section
      id="qualifications"
      className="border-b border-[#D8E4F3] bg-[#F4F8FD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1D4ED8]">{t.kicker}</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B2240] sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t.subtitle}
          </p>
        </div>

        {/* 3-Card Education Timeline (Strictly verified details only) */}
        <div className="relative mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {qualifications.map((item, idx) => (
            <article
              key={item.id}
              className="relative flex flex-col rounded-2xl border border-[#D8E4F3] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-sm sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3FE] text-[#0B2240]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs font-semibold tabular-nums text-[#1D4ED8]">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold text-[#0B2240]">
                {language === 'bn' ? item.degreeBn : item.degreeEn}
              </h3>

              <p className="mt-2 text-base font-semibold text-[#153A6B]">
                {language === 'bn' ? item.standingBn : item.standingEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
