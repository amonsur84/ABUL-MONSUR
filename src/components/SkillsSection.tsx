import {
  Calculator,
  Cpu,
  FileText,
  Laptop,
  MonitorPlay,
  Palette,
  Presentation,
  Wrench,
} from 'lucide-react';
import { SKILL_CARDS } from '../data/defaultData';
import { UI_TEXT } from '../data/translations';
import { Language, SkillCardItem } from '../types/portfolio';

interface SkillsSectionProps {
  language: Language;
}

function renderSkillIcon(iconKey: SkillCardItem['iconKey']) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'math':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'canva':
      return <Palette className={cls} aria-hidden="true" />;
    case 'powerpoint':
      return <Presentation className={cls} aria-hidden="true" />;
    case 'ai':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'computer':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'troubleshooting':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'content':
      return <FileText className={cls} aria-hidden="true" />;
    case 'tech':
      return <MonitorPlay className={cls} aria-hidden="true" />;
  }
}

export default function SkillsSection({ language }: SkillsSectionProps) {
  const t = UI_TEXT[language].skills;

  return (
    <section
      id="skills"
      className="border-b border-[#D8E4F3] bg-white py-16 sm:py-20 lg:py-24"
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

        {/* 8 Skill Cards with Icons (Strictly zero fabricated percentages) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CARDS.map((skill) => (
            <article
              key={skill.id}
              className="group flex items-start gap-4 rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:bg-white hover:shadow-sm"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B2240] text-white transition-colors duration-150 group-hover:bg-[#1D4ED8]">
                {renderSkillIcon(skill.iconKey)}
              </div>
              <h3 className="font-display pt-1 text-base font-bold leading-snug text-[#0B2240]">
                {language === 'bn' ? skill.titleBn : skill.titleEn}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
