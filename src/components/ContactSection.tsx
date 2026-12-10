import {
  Building2,
  CheckCircle2,
  Facebook,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Send,
  User,
  X,
  Youtube,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { UI_TEXT } from '../data/translations';
import { ContactInfo, Language } from '../types/portfolio';
import { isSafeHttpUrl } from '../utils/storage';

interface ContactSectionProps {
  language: Language;
  contact: ContactInfo;
  onUpdateContact: (next: ContactInfo) => void;
}

interface ValidatedSubmission {
  visitorName: string;
  emailAddress: string;
  subject: string;
  message: string;
}

function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export default function ContactSection({
  language,
  contact,
  onUpdateContact,
}: ContactSectionProps) {
  const t = UI_TEXT[language].contact;

  const [visitorName, setVisitorName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ValidatedSubmission | null>(null);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [draftEmail, setDraftEmail] = useState(contact.email);
  const [draftMobile, setDraftMobile] = useState(contact.mobile);
  const [draftFacebook, setDraftFacebook] = useState(contact.facebook);
  const [draftYoutube, setDraftYoutube] = useState(contact.youtube);
  const [editError, setEditError] = useState<string | null>(null);

  const openEditModal = () => {
    setDraftEmail(contact.email);
    setDraftMobile(contact.mobile);
    setDraftFacebook(contact.facebook);
    setDraftYoutube(contact.youtube);
    setEditError(null);
    setEditModalOpen(true);
  };

  const handleSaveContact = () => {
    if (draftFacebook.trim() && !isSafeHttpUrl(draftFacebook.trim())) {
      setEditError('Facebook link must start with https:// or http://');
      return;
    }
    if (draftYoutube.trim() && !isSafeHttpUrl(draftYoutube.trim())) {
      setEditError('YouTube link must start with https:// or http://');
      return;
    }
    setEditError(null);
    onUpdateContact({
      email: draftEmail.trim(),
      mobile: draftMobile.trim(),
      facebook: draftFacebook.trim(),
      youtube: draftYoutube.trim(),
    });
    setEditModalOpen(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeInput(visitorName);
    const cleanEmail = sanitizeInput(emailAddress);
    const cleanSubject = sanitizeInput(subject);
    const cleanMessage = sanitizeInput(message);

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      setFormError(
        language === 'bn'
          ? 'অনুগ্রহ করে নাম, ইমেইল, বিষয় এবং বার্তা পূরণ করুন।'
          : 'Please complete Visitor Name, Email Address, Subject, and Message.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setFormError(
        language === 'bn'
          ? 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।'
          : 'Please enter a valid email address.'
      );
      return;
    }

    setFormError(null);
    setSubmitted({
      visitorName: cleanName,
      emailAddress: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });
    setVisitorName('');
    setEmailAddress('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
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

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Contact Information Card */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-[#D8E4F3] bg-[#F4F8FD] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#D8E4F3] pb-4">
                <h3 className="font-display text-lg font-bold text-[#0B2240]">
                  {t.infoTitle}
                </h3>
                <button
                  type="button"
                  onClick={openEditModal}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-[#D8E4F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2240] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.editInfo}
                </button>
              </div>

              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.nameLabel}
                    </dt>
                    <dd className="text-sm font-bold text-[#0B2240]">
                      {language === 'bn' ? 'আবুল মনসুর' : 'Abul Monsur'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.designationLabel} &amp; {t.institutionLabel}
                    </dt>
                    <dd className="text-sm font-semibold text-[#0B2240]">
                      {language === 'bn'
                        ? 'সহকারী শিক্ষক (গণিত), রাজনগর উচ্চ বিদ্যালয়'
                        : 'Assistant Teacher (Mathematics), Rajnagar High School'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.addressLabel}
                    </dt>
                    <dd className="text-sm font-semibold text-[#0B2240]">
                      {language === 'bn'
                        ? 'কলমাকান্দা, নেত্রকোনা, বাংলাদেশ'
                        : 'Kalmakanda, Netrokona, Bangladesh'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">
                      {t.emailLabel}
                    </dt>
                    <dd className="truncate text-sm font-semibold">
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-[#1D4ED8] hover:underline"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={openEditModal}
                          className="font-mono text-xs text-slate-500 hover:text-[#1D4ED8]"
                        >
                          [EMAIL ADDRESS]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">
                      {t.mobileLabel}
                    </dt>
                    <dd className="truncate text-sm font-semibold">
                      {contact.mobile ? (
                        <a
                          href={`tel:${contact.mobile}`}
                          className="font-mono tabular-nums text-[#1D4ED8] hover:underline"
                        >
                          {contact.mobile}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={openEditModal}
                          className="font-mono text-xs text-slate-500 hover:text-[#1D4ED8]"
                        >
                          [PHONE NUMBER]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">
                      {t.facebookLabel}
                    </dt>
                    <dd className="truncate text-sm font-semibold">
                      {contact.facebook && isSafeHttpUrl(contact.facebook) ? (
                        <a
                          href={contact.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1D4ED8] hover:underline"
                        >
                          {contact.facebook}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={openEditModal}
                          className="font-mono text-xs text-slate-500 hover:text-[#1D4ED8]"
                        >
                          [FACEBOOK LINK]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500">
                      {t.youtubeLabel}
                    </dt>
                    <dd className="truncate text-sm font-semibold">
                      {contact.youtube && isSafeHttpUrl(contact.youtube) ? (
                        <a
                          href={contact.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1D4ED8] hover:underline"
                        >
                          {contact.youtube}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={openEditModal}
                          className="font-mono text-xs text-slate-500 hover:text-[#1D4ED8]"
                        >
                          [YOUTUBE LINK]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D8E4F3] bg-white p-6 shadow-xs sm:p-8">
              <h3 className="font-display text-lg font-bold text-[#0B2240]">
                {t.formTitle}
              </h3>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#D8E4F3] bg-[#F4F8FD] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B2240] text-white">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display mt-4 text-lg font-bold text-[#0B2240]">
                    {t.successTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t.successBody}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {contact.email && (
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          submitted.subject
                        )}&body=${encodeURIComponent(
                          `From: ${submitted.visitorName} (${submitted.emailAddress})\n\n${submitted.message}`
                        )}`}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B2240] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Send via Email App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-[#B8CEE9] bg-white px-4 py-2 text-xs font-semibold text-[#0B2240] hover:border-[#1D4ED8]"
                    >
                      {t.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="visitor-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {t.visitorName}
                      </label>
                      <input
                        id="visitor-name"
                        type="text"
                        required
                        maxLength={120}
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="visitor-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {t.emailAddress}
                      </label>
                      <input
                        id="visitor-email"
                        type="email"
                        required
                        maxLength={160}
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-subject"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {t.subject}
                    </label>
                    <input
                      id="visitor-subject"
                      type="text"
                      required
                      maxLength={200}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {t.message}
                    </label>
                    <textarea
                      id="visitor-message"
                      rows={5}
                      required
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B2240] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t.sendButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Contact Links Modal */}
      {editModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-contact-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061529]/75 p-4 backdrop-blur-sm"
          onClick={() => setEditModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3
                id="edit-contact-title"
                className="font-display text-lg font-bold text-[#0B2240]"
              >
                {t.editInfo}
              </h3>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  value={draftEmail}
                  onChange={(e) => setDraftEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.mobileLabel}
                </label>
                <input
                  type="tel"
                  value={draftMobile}
                  onChange={(e) => setDraftMobile(e.target.value)}
                  placeholder="+8801XXXXXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.facebookLabel}
                </label>
                <input
                  type="url"
                  value={draftFacebook}
                  onChange={(e) => setDraftFacebook(e.target.value)}
                  placeholder="https://www.facebook.com/..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.youtubeLabel}
                </label>
                <input
                  type="url"
                  value={draftYoutube}
                  onChange={(e) => setDraftYoutube(e.target.value)}
                  placeholder="https://www.youtube.com/..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {editError && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {editError}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="min-h-[42px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveContact}
                className="min-h-[42px] rounded-xl bg-[#0B2240] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Save Contact Info
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
