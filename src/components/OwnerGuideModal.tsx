import { RotateCcw, X } from 'lucide-react';
import { Language } from '../types/portfolio';

interface OwnerGuideModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onResetAll: () => void;
}

export default function OwnerGuideModal({
  open,
  language,
  onClose,
  onResetAll,
}: OwnerGuideModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <h2
            id="owner-guide-title"
            className="font-display text-xl font-bold text-[#0B2240]"
          >
            {language === 'bn'
              ? 'ছবি, উপকরণ ও তথ্য হালনাগাদ করার নির্দেশিকা'
              : 'Instructions for Updating Images, Resources & Profile Info'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close instructions"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700">
          <div className="rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-4">
            <h3 className="font-display font-bold text-[#0B2240]">
              1. Replacing Profile, Certificate &amp; Gallery Images
            </h3>
            <p className="mt-1">
              Click <strong>Upload / Replace Photo</strong> on the hero portrait frame,{' '}
              <strong>Upload Certificate Image</strong> in Achievements &amp; Awards, or{' '}
              <strong>Upload / Replace</strong> on any Photo Gallery card. Images are saved automatically in your browser.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-4">
            <h3 className="font-display font-bold text-[#0B2240]">
              2. Uploading Your CV &amp; Teaching Resources
            </h3>
            <p className="mt-1">
              Click <strong>Download CV</strong> in the hero section to upload your own PDF/DOC CV file. In the{' '}
              <strong>Teaching Resources</strong> section, click <strong>Upload Resource</strong> to add presentations, videos, infographics, PDFs, or external links.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-4">
            <h3 className="font-display font-bold text-[#0B2240]">
              3. Updating Statement, Trainings, Awards &amp; Contact Links
            </h3>
            <p className="mt-1">
              Use <strong>Edit Statement</strong> in About Me, <strong>Manage Trainings</strong> in Professional Training,{' '}
              <strong>Edit Award</strong> in Achievements, and <strong>Edit Contact Links</strong> in the Contact section to enter your email, mobile number, Facebook, and YouTube URLs.
            </p>
          </div>

          <div className="rounded-2xl border border-[#D8E4F3] bg-white p-4">
            <h3 className="font-display font-bold text-[#0B2240]">
              4. Source Code Configuration
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              All default bilingual text and verified profile records live in{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[#0B2240]">
                src/data/defaultData.ts
              </code>{' '}
              and{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[#0B2240]">
                src/data/translations.ts
              </code>{' '}
              for easy permanent updates before deployment.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={() => {
              onResetAll();
              onClose();
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Saved Changes to Placeholders
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-xl bg-[#0B2240] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
