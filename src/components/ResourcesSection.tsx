import {
  Download,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { RESOURCE_CATEGORIES } from '../data/defaultData';
import { RESOURCE_CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import {
  Language,
  ResourceCategory,
  TeachingResourceItem,
} from '../types/portfolio';
import {
  downloadResourceItem,
  isSafeHttpUrl,
  readFileAsDataUrl,
} from '../utils/storage';

interface ResourcesSectionProps {
  language: Language;
  resources: TeachingResourceItem[];
  onUpdateResources: (next: TeachingResourceItem[]) => void;
}

export default function ResourcesSection({
  language,
  resources,
  onUpdateResources,
}: ResourcesSectionProps) {
  const t = UI_TEXT[language].resources;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResourceCategory>(
    'Mathematics Presentations'
  );
  const [description, setDescription] = useState('');
  const [externalUrl, setExternalUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [fileDataUrl, setFileDataUrl] = useState<string | undefined>();
  const [fileName, setFileName] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? resources
      : resources.filter((item) => item.category === selectedCategory);

  const handleThumbUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const url = await readFileAsDataUrl(file);
      setThumbnailUrl(url);
    } finally {
      e.target.value = '';
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      setFileDataUrl(url);
      setFileName(file.name);
    } finally {
      e.target.value = '';
    }
  };

  const handleCreateResource = () => {
    if (!title.trim()) {
      setFormError('Please enter a resource title.');
      return;
    }
    if (externalUrl.trim() && !isSafeHttpUrl(externalUrl.trim())) {
      setFormError('External link must start with https:// or http://');
      return;
    }

    const nextItem: TeachingResourceItem = {
      id: `res-${Date.now()}`,
      title: title.trim(),
      category,
      description: description.trim(),
      thumbnailUrl,
      fileDataUrl,
      fileName,
      externalUrl: externalUrl.trim() || undefined,
      createdAt: new Date().toLocaleDateString(),
    };

    onUpdateResources([nextItem, ...resources]);
    setTitle('');
    setDescription('');
    setExternalUrl('');
    setThumbnailUrl(null);
    setFileDataUrl(undefined);
    setFileName(undefined);
    setFormError(null);
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    onUpdateResources(resources.filter((r) => r.id !== id));
  };

  return (
    <section
      id="resources"
      className="border-b border-[#D8E4F3] bg-white py-16 sm:py-20 lg:py-24"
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
            onClick={() => setModalOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B2240] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t.addBtn}
          </button>
        </div>

        {/* 7 Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter teaching resources"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === 'All'
                ? 'bg-[#0B2240] text-white'
                : 'border border-[#D8E4F3] bg-[#F4F8FD] text-slate-700 hover:border-[#1D4ED8] hover:text-[#0B2240]'
            }`}
          >
            {t.all}
          </button>

          {RESOURCE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0B2240] text-white'
                    : 'border border-[#D8E4F3] bg-[#F4F8FD] text-slate-700 hover:border-[#1D4ED8] hover:text-[#0B2240]'
                }`}
              >
                {RESOURCE_CATEGORY_LABELS[cat][language]}
              </button>
            );
          })}
        </div>

        {/* Empty State or Real Uploaded Resources */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#B8CEE9] bg-[#F4F8FD] px-6 py-14 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#1D4ED8] shadow-xs">
              <FolderOpen className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-5 text-xl font-bold text-[#0B2240]">
              {t.emptyTitle}
            </h3>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600">
              {t.emptyBody}
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B2240]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              {t.addBtn}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] transition-all duration-150 hover:border-[#1D4ED8] hover:bg-white hover:shadow-sm"
              >
                <div className="aspect-[16/10] w-full bg-[#EBF3FE]">
                  {item.thumbnailUrl ? (
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-[#1D4ED8]/70">
                      <ImageIcon className="h-8 w-8" aria-hidden="true" />
                      <span className="mt-2 text-xs font-medium text-slate-500">
                        {RESOURCE_CATEGORY_LABELS[item.category][language]}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                    <span className="text-[#1D4ED8]">
                      {RESOURCE_CATEGORY_LABELS[item.category][language]}
                    </span>
                    <span className="tabular-nums">{item.createdAt}</span>
                  </div>

                  <h3 className="font-display mt-2 text-lg font-bold text-[#0B2240]">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8E4F3] pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.fileDataUrl && item.fileName && (
                        <button
                          type="button"
                          onClick={() => downloadResourceItem(item)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0B2240] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.downloadFile}
                        </button>
                      )}

                      {item.externalUrl && isSafeHttpUrl(item.externalUrl) && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#B8CEE9] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B2240] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.openLink}
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Upload Resource Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-resource-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/75 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3
                id="upload-resource-title"
                className="font-display text-lg font-bold text-[#0B2240]"
              >
                {t.addBtn}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ResourceCategory)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                >
                  {RESOURCE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {RESOURCE_CATEGORY_LABELS[cat][language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter resource title"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Briefly describe the topic, class level, or learning objective"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Thumbnail Image (Optional)
                  </span>
                  <label className="mt-1.5 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-[#F4F8FD] px-3 py-2 text-xs font-semibold text-[#0B2240] hover:border-[#1D4ED8]">
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                    {thumbnailUrl ? 'Replace Thumbnail' : 'Upload Thumbnail'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbUpload}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Downloadable File (Optional)
                  </span>
                  <label className="mt-1.5 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-[#F4F8FD] px-3 py-2 text-xs font-semibold text-[#0B2240] hover:border-[#1D4ED8]">
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    <span className="truncate">
                      {fileName ? fileName : 'Attach File (PDF/PPT)'}
                    </span>
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  External Link (Optional, e.g., Google Drive / YouTube)
                </label>
                <input
                  type="url"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {formError}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[42px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateResource}
                className="min-h-[42px] rounded-xl bg-[#0B2240] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Save Resource
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
