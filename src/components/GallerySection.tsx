import { Eye, ImagePlus, Plus, RotateCcw, Upload, X } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { GALLERY_CATEGORIES } from '../data/defaultData';
import { GALLERY_CATEGORY_LABELS, UI_TEXT } from '../data/translations';
import { GalleryCategory, GalleryItem, Language } from '../types/portfolio';
import { readFileAsDataUrl } from '../utils/storage';

interface GallerySectionProps {
  language: Language;
  gallery: GalleryItem[];
  onUpdateGallery: (next: GalleryItem[]) => void;
}

export default function GallerySection({
  language,
  gallery,
  onUpdateGallery,
}: GallerySectionProps) {
  const t = UI_TEXT[language].gallery;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newCategory, setNewCategory] =
    useState<GalleryCategory>('Classroom Teaching');
  const [newCaption, setNewCaption] = useState('');
  const [newImageUrl, setNewImageUrl] = useState<string | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  const handleReplaceImage = async (
    id: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const url = await readFileAsDataUrl(file);
      onUpdateGallery(
        gallery.map((item) =>
          item.id === id ? { ...item, imageUrl: url } : item
        )
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleNewImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const url = await readFileAsDataUrl(file);
      setNewImageUrl(url);
    } finally {
      e.target.value = '';
    }
  };

  const handleAddPhotoSlot = () => {
    const nextItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      category: newCategory,
      caption: newCaption.trim() || newCategory,
      imageUrl: newImageUrl,
    };
    onUpdateGallery([...gallery, nextItem]);
    setNewCaption('');
    setNewImageUrl(null);
    setAddModalOpen(false);
  };

  return (
    <section
      id="gallery"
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
            onClick={() => setAddModalOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D8E4F3] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t.addPhoto}
          </button>
        </div>

        {/* 5 Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter photo gallery"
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
                : 'border border-[#D8E4F3] bg-white text-slate-700 hover:border-[#1D4ED8]'
            }`}
          >
            {t.all}
          </button>

          {GALLERY_CATEGORIES.map((cat) => {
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
                    : 'border border-[#D8E4F3] bg-white text-slate-700 hover:border-[#1D4ED8]'
                }`}
              >
                {GALLERY_CATEGORY_LABELS[cat][language]}
              </button>
            );
          })}
        </div>

        {/* Replaceable Image Placeholder Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#D8E4F3] bg-white p-3 shadow-xs transition-all duration-150 hover:border-[#1D4ED8] hover:shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F8FD]">
                {item.imageUrl ? (
                  <>
                    <img
                      src={item.imageUrl}
                      alt={item.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`View ${item.caption}`}
                      className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0B2240] shadow-sm hover:bg-[#0B2240] hover:text-white"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#B8CEE9] bg-[#F8FBFF] px-5 text-center">
                    <ImagePlus
                      className="h-9 w-9 text-[#1D4ED8]/75"
                      aria-hidden="true"
                    />
                    <p className="font-display mt-3 text-sm font-bold text-[#0B2240]">
                      {GALLERY_CATEGORY_LABELS[item.category][language]}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {t.placeholderText} · {t.uploadHint}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 px-1 pt-3 pb-1">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#1D4ED8]">
                    {GALLERY_CATEGORY_LABELS[item.category][language]}
                  </p>
                  <p className="truncate text-sm font-bold text-[#0B2240]">
                    {item.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#EBF3FE] px-3 py-1.5 text-xs font-semibold text-[#0B2240] transition-colors hover:bg-[#0B2240] hover:text-white">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.replacePhoto}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleReplaceImage(item.id, e)}
                      className="sr-only"
                    />
                  </label>

                  {item.imageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateGallery(
                          gallery.map((g) =>
                            g.id === item.id ? { ...g, imageUrl: null } : g
                          )
                        )
                      }
                      title="Reset to placeholder"
                      aria-label="Reset to placeholder"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-rose-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem?.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo preview"
              className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B2240] shadow-md hover:bg-[#0B2240] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.caption}
              className="max-h-[75vh] w-full rounded-2xl object-contain"
            />
            <div className="px-3 pt-3 pb-2">
              <p className="text-xs font-semibold text-[#1D4ED8]">
                {GALLERY_CATEGORY_LABELS[lightboxItem.category][language]}
              </p>
              <p className="font-display text-base font-bold text-[#0B2240]">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add Photo Slot Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/75 p-4 backdrop-blur-sm"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-display text-lg font-bold text-[#0B2240]">
                {t.addPhoto}
              </h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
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
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as GalleryCategory)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                >
                  {GALLERY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {GALLERY_CATEGORY_LABELS[cat][language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Caption
                </label>
                <input
                  type="text"
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  placeholder="Enter photo caption"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-[#F4F8FD] px-4 py-2 text-xs font-semibold text-[#0B2240] hover:border-[#1D4ED8]">
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  {newImageUrl ? 'Replace Selected Photo' : 'Select Photo File'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleNewImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="min-h-[42px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddPhotoSlot}
                className="min-h-[42px] rounded-xl bg-[#0B2240] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Add to Gallery
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
