import { Check, Pencil, Quote, X } from 'lucide-react';
import { useState } from 'react';
import { UI_TEXT } from '../data/translations';
import { Language } from '../types/portfolio';

interface AboutSectionProps {
  language: Language;
  paragraphsBn: string[];
  onUpdateParagraphsBn: (next: string[]) => void;
}

export default function AboutSection({
  language,
  paragraphsBn,
  onUpdateParagraphsBn,
}: AboutSectionProps) {
  const t = UI_TEXT[language].about;
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(paragraphsBn.join('\n\n'));

  const handleOpenEdit = () => {
    setDraftText(paragraphsBn.join('\n\n'));
    setIsEditing(true);
  };

  const handleSave = () => {
    const cleaned = draftText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (cleaned.length > 0) {
      onUpdateParagraphsBn(cleaned);
    }
    setIsEditing(false);
  };

  return (
    <section
      id="about"
      className="border-b border-[#D8E4F3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">{t.kicker}</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B2240] sm:text-4xl">
              {t.heading}
            </h2>
          </div>

          {!isEditing ? (
            <button
              type="button"
              onClick={handleOpenEdit}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-xl border border-[#D8E4F3] bg-[#F4F8FD] px-4 py-2 text-xs font-semibold text-[#0B2240] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:self-auto"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {t.editBtn}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                {t.cancelBtn}
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex min-h-[42px] items-center gap-1 rounded-xl bg-[#0B2240] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {t.saveBtn}
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Authentic Bengali Personal Statement */}
          <div
            className={`rounded-3xl border border-[#D8E4F3] bg-[#F4F8FD] p-6 sm:p-8 lg:p-10 ${
              language === 'en' ? 'lg:col-span-7' : 'lg:col-span-12'
            }`}
          >
            <div className="mb-5 flex items-center gap-2.5 text-sm font-semibold text-[#0B2240]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B2240] text-white">
                <Quote className="h-4 w-4" aria-hidden="true" />
              </div>
              <span>ব্যক্তিগত বক্তব্য ও শিক্ষকতা দর্শন</span>
            </div>

            {isEditing ? (
              <textarea
                rows={10}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                aria-label="Edit personal statement"
                className="w-full rounded-2xl border border-[#B8CEE9] bg-white p-4 text-base leading-relaxed text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
              />
            ) : (
              <div className="space-y-4">
                {paragraphsBn.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-[1.85] text-slate-800 sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* English Companion Summary in EN mode */}
          {language === 'en' && (
            <div className="rounded-3xl border border-[#D8E4F3] bg-white p-6 sm:p-8 lg:col-span-5">
              <h3 className="font-display text-lg font-bold text-[#0B2240]">
                {t.translationHeading}
              </h3>
              <div className="mt-4 space-y-3.5 border-t border-[#EBF3FE] pt-4">
                {t.translationParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-slate-600"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
