import { CheckCircle2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { UI_TEXT } from '../data/translations';
import { Language, TrainingItem } from '../types/portfolio';

interface TrainingSectionProps {
  language: Language;
  trainings: TrainingItem[];
  onUpdateTrainings: (next: TrainingItem[]) => void;
}

export default function TrainingSection({
  language,
  trainings,
  onUpdateTrainings,
}: TrainingSectionProps) {
  const t = UI_TEXT[language].training;
  const [editMode, setEditMode] = useState(false);
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newTitleBn, setNewTitleBn] = useState('');

  const handleAddTraining = () => {
    if (!newTitleEn.trim()) return;
    const item: TrainingItem = {
      id: `tr-${Date.now()}`,
      titleEn: newTitleEn.trim(),
      titleBn: newTitleBn.trim() || newTitleEn.trim(),
    };
    onUpdateTrainings([...trainings, item]);
    setNewTitleEn('');
    setNewTitleBn('');
  };

  const handleRemove = (id: string) => {
    onUpdateTrainings(trainings.filter((item) => item.id !== id));
  };

  return (
    <section
      id="training"
      className="border-b border-[#D8E4F3] bg-[#F4F8FD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">{t.kicker}</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B2240] sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setEditMode((prev) => !prev)}
            className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:self-auto ${
              editMode
                ? 'bg-[#0B2240] text-white'
                : 'border border-[#D8E4F3] bg-white text-[#0B2240] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
            }`}
          >
            {editMode ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                {language === 'bn' ? 'সম্পাদনা শেষ' : 'Done Editing'}
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                {language === 'bn' ? 'প্রশিক্ষণ সম্পাদনা' : 'Manage Trainings'}
              </>
            )}
          </button>
        </div>

        {editMode && (
          <div className="mt-6 rounded-2xl border border-[#B8CEE9] bg-white p-5">
            <p className="font-display text-sm font-bold text-[#0B2240]">
              {t.addBtn}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <input
                  type="text"
                  value={newTitleEn}
                  onChange={(e) => setNewTitleEn(e.target.value)}
                  placeholder="Course title (English)"
                  aria-label="Course title in English"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-5">
                <input
                  type="text"
                  value={newTitleBn}
                  onChange={(e) => setNewTitleBn(e.target.value)}
                  placeholder="কোর্সের নাম (বাংলা - ঐচ্ছিক)"
                  aria-label="Course title in Bengali"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={handleAddTraining}
                  disabled={!newTitleEn.trim()}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0B2240] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-50"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.addBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainings.map((course, idx) => (
            <article
              key={course.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#D8E4F3] bg-white p-5 transition-all duration-150 hover:border-[#1D4ED8] hover:shadow-xs"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF3FE] text-[#1D4ED8]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold tabular-nums text-slate-400">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display truncate text-sm font-bold text-[#0B2240] sm:text-base">
                    {language === 'bn' ? course.titleBn : course.titleEn}
                  </h3>
                </div>
              </div>

              {editMode && (
                <button
                  type="button"
                  onClick={() => handleRemove(course.id)}
                  aria-label={`${t.removeBtn} ${course.titleEn}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
