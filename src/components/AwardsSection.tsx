import { Award, Eye, Pencil, Plus, RotateCcw, Upload, X } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { UI_TEXT } from '../data/translations';
import { AwardItem, Language } from '../types/portfolio';
import { readFileAsDataUrl } from '../utils/storage';

interface AwardsSectionProps {
  language: Language;
  awards: AwardItem[];
  onUpdateAwards: (next: AwardItem[]) => void;
}

export default function AwardsSection({
  language,
  awards,
  onUpdateAwards,
}: AwardsSectionProps) {
  const t = UI_TEXT[language].awards;
  const [previewCert, setPreviewCert] = useState<AwardItem | null>(null);
  const [editingAward, setEditingAward] = useState<AwardItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [draftEvent, setDraftEvent] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftRecognition, setDraftRecognition] = useState('');

  const handleCertUpload = async (
    awardId: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onUpdateAwards(
        awards.map((a) =>
          a.id === awardId ? { ...a, certificateImageUrl: dataUrl } : a
        )
      );
    } finally {
      e.target.value = '';
    }
  };

  const openEdit = (award: AwardItem) => {
    setEditingAward(award);
    setIsAdding(false);
    setDraftEvent(language === 'bn' ? award.eventBn : award.eventEn);
    setDraftTitle(language === 'bn' ? award.titleBn : award.titleEn);
    setDraftRecognition(
      language === 'bn' ? award.recognitionBn : award.recognitionEn
    );
  };

  const openAdd = () => {
    setEditingAward(null);
    setIsAdding(true);
    setDraftEvent('');
    setDraftTitle('');
    setDraftRecognition('');
  };

  const handleSave = () => {
    if (!draftEvent.trim() || !draftTitle.trim()) return;
    if (isAdding) {
      const next: AwardItem = {
        id: `aw-${Date.now()}`,
        eventEn: draftEvent.trim(),
        eventBn: draftEvent.trim(),
        titleEn: draftTitle.trim(),
        titleBn: draftTitle.trim(),
        recognitionEn: draftRecognition.trim(),
        recognitionBn: draftRecognition.trim(),
        certificateImageUrl: null,
      };
      onUpdateAwards([...awards, next]);
      setIsAdding(false);
    } else if (editingAward) {
      onUpdateAwards(
        awards.map((a) =>
          a.id === editingAward.id
            ? {
                ...a,
                eventEn: language === 'en' ? draftEvent.trim() : a.eventEn,
                eventBn: language === 'bn' ? draftEvent.trim() : a.eventBn,
                titleEn: language === 'en' ? draftTitle.trim() : a.titleEn,
                titleBn: language === 'bn' ? draftTitle.trim() : a.titleBn,
                recognitionEn:
                  language === 'en'
                    ? draftRecognition.trim()
                    : a.recognitionEn,
                recognitionBn:
                  language === 'bn'
                    ? draftRecognition.trim()
                    : a.recognitionBn,
              }
            : a
        )
      );
      setEditingAward(null);
    }
  };

  return (
    <section
      id="awards"
      className="border-b border-[#D8E4F3] bg-[#F4F8FD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">{t.kicker}</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B2240] sm:text-4xl">
              {t.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={openAdd}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-xl border border-[#D8E4F3] bg-white px-4 py-2 text-xs font-semibold text-[#0B2240] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:self-auto"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {t.addAward}
          </button>
        </div>

        <div className="mt-10 space-y-6">
          {awards.map((award) => (
            <article
              key={award.id}
              className="grid grid-cols-1 gap-8 rounded-3xl border border-[#D8E4F3] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              {/* Left Award Details */}
              <div className="lg:col-span-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B2240] text-white">
                    <Award className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <button
                    type="button"
                    onClick={() => openEdit(award)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D8E4F3] px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.editAward}
                  </button>
                </div>

                <p className="mt-5 text-sm font-semibold text-[#1D4ED8]">
                  {language === 'bn' ? award.eventBn : award.eventEn}
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-bold text-[#0B2240] sm:text-3xl">
                  {t.awardLabel}:{' '}
                  {language === 'bn' ? award.titleBn : award.titleEn}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  <span className="font-semibold text-[#0B2240]">
                    {t.recognitionLabel}:
                  </span>{' '}
                  {language === 'bn' ? award.recognitionBn : award.recognitionEn}
                </p>
              </div>

              {/* Right Replaceable Certificate Placeholder */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                    {award.certificateImageUrl ? (
                      <>
                        <img
                          src={award.certificateImageUrl}
                          alt={`${award.eventEn} certificate`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPreviewCert(award)}
                          aria-label="View certificate fullscreen"
                          className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0B2240] shadow-sm hover:bg-[#0B2240] hover:text-white"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#B8CEE9] bg-[#F8FBFF] px-6 text-center">
                        <Award
                          className="h-10 w-10 text-[#1D4ED8]/70"
                          aria-hidden="true"
                        />
                        <p className="font-display mt-3 text-sm font-bold text-[#0B2240]">
                          {t.certPlaceholder}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {language === 'bn' ? award.eventBn : award.eventEn}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#0B2240] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      {award.certificateImageUrl ? t.replaceCert : t.uploadCert}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleCertUpload(award.id, e)}
                        className="sr-only"
                      />
                    </label>

                    {award.certificateImageUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateAwards(
                            awards.map((a) =>
                              a.id === award.id
                                ? { ...a, certificateImageUrl: null }
                                : a
                            )
                          )
                        }
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:text-rose-600"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox for Uploaded Certificate */}
      {previewCert?.certificateImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B2240] shadow-md hover:bg-[#0B2240] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={previewCert.certificateImageUrl}
              alt={previewCert.eventEn}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}

      {/* Add / Edit Award Modal */}
      {(isAdding || editingAward) && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/75 p-4 backdrop-blur-sm"
          onClick={() => {
            setIsAdding(false);
            setEditingAward(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-display text-lg font-bold text-[#0B2240]">
                {isAdding ? t.addAward : t.editAward}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setEditingAward(null);
                }}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Event / Year
                </label>
                <input
                  type="text"
                  value={draftEvent}
                  onChange={(e) => setDraftEvent(e.target.value)}
                  placeholder="e.g., National Education Week – 2018"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Award Title
                </label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="e.g., Best Teacher (Madrasa Category)"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Recognition Details
                </label>
                <textarea
                  rows={3}
                  value={draftRecognition}
                  onChange={(e) => setDraftRecognition(e.target.value)}
                  placeholder="e.g., Awarded by the Upazila Nirbahi Officer, Barhatta."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setEditingAward(null);
                }}
                className="min-h-[42px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!draftEvent.trim() || !draftTitle.trim()}
                className="min-h-[42px] rounded-xl bg-[#0B2240] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
