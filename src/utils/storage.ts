import { DEFAULT_PORTFOLIO_STATE } from '../data/defaultData';
import { PortfolioState, TeachingResourceItem } from '../types/portfolio';

const STORAGE_KEY = 'abul_monsur_portfolio_v2';

export function loadPortfolioState(): PortfolioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_STATE;
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    return {
      portraitUrl:
        parsed.portraitUrl !== undefined
          ? parsed.portraitUrl
          : DEFAULT_PORTFOLIO_STATE.portraitUrl,
      cvFileDataUrl: parsed.cvFileDataUrl ?? null,
      cvFileName: parsed.cvFileName ?? null,
      aboutParagraphsBn:
        Array.isArray(parsed.aboutParagraphsBn) &&
        parsed.aboutParagraphsBn.length > 0
          ? parsed.aboutParagraphsBn
          : DEFAULT_PORTFOLIO_STATE.aboutParagraphsBn,
      qualifications:
        Array.isArray(parsed.qualifications) && parsed.qualifications.length > 0
          ? parsed.qualifications
          : DEFAULT_PORTFOLIO_STATE.qualifications,
      trainings:
        Array.isArray(parsed.trainings) && parsed.trainings.length > 0
          ? parsed.trainings
          : DEFAULT_PORTFOLIO_STATE.trainings,
      awards:
        Array.isArray(parsed.awards) && parsed.awards.length > 0
          ? parsed.awards
          : DEFAULT_PORTFOLIO_STATE.awards,
      resources: Array.isArray(parsed.resources)
        ? parsed.resources
        : DEFAULT_PORTFOLIO_STATE.resources,
      gallery:
        Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_PORTFOLIO_STATE.gallery,
      contact: {
        ...DEFAULT_PORTFOLIO_STATE.contact,
        ...(parsed.contact || {}),
      },
    };
  } catch {
    return DEFAULT_PORTFOLIO_STATE;
  }
}

export function savePortfolioState(state: PortfolioState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Handle storage limit cleanly
  }
}

export function resetPortfolioState(): PortfolioState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_PORTFOLIO_STATE;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function isSafeHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function triggerDataUrlDownload(dataUrl: string, fileName: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadVerifiedCvSummary(state: PortfolioState): void {
  if (state.cvFileDataUrl && state.cvFileName) {
    triggerDataUrlDownload(state.cvFileDataUrl, state.cvFileName);
    return;
  }

  const lines = [
    'CURRICULUM VITAE',
    '================',
    'Name: Abul Monsur (আবুল মনসুর)',
    'Designation: Assistant Teacher (Mathematics)',
    'Institution: Rajnagar High School',
    'Location: Kalmakanda, Netrokona, Bangladesh',
    'Experience: 12+ Years of Teaching Experience',
    state.contact.email ? `Email: ${state.contact.email}` : 'Email: [EMAIL ADDRESS]',
    state.contact.mobile ? `Mobile: ${state.contact.mobile}` : 'Mobile: [PHONE NUMBER]',
    '',
    'EDUCATIONAL QUALIFICATIONS',
    '--------------------------',
    ...state.qualifications.map((q) => `- ${q.degreeEn} – ${q.standingEn}`),
    '',
    'PROFESSIONAL TRAINING',
    '---------------------',
    ...state.trainings.map((t) => `- ${t.titleEn}`),
    '',
    'ACHIEVEMENTS & AWARDS',
    '---------------------',
    ...state.awards.map(
      (a) => `- ${a.eventEn}: ${a.titleEn} (${a.recognitionEn})`
    ),
  ];

  const blob = new Blob([lines.join('\n')], {
    type: 'text/plain;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Abul-Monsur-CV-Summary.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadResourceItem(item: TeachingResourceItem): void {
  if (item.fileDataUrl && item.fileName) {
    triggerDataUrlDownload(item.fileDataUrl, item.fileName);
  }
}
