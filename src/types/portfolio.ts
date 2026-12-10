export type Language = 'en' | 'bn';

export type ResourceCategory =
  | 'Mathematics Presentations'
  | 'Educational Videos'
  | 'Infographics'
  | 'PDF Learning Materials'
  | 'Lesson Plans'
  | 'Digital Teaching Resources'
  | 'AI-Generated Educational Content';

export type GalleryCategory =
  | 'Classroom Teaching'
  | 'Training Activities'
  | 'Educational Events'
  | 'Certificates and Awards'
  | 'School Activities';

export interface QualificationItem {
  id: string;
  degreeEn: string;
  degreeBn: string;
  standingEn: string;
  standingBn: string;
}

export interface TrainingItem {
  id: string;
  titleEn: string;
  titleBn: string;
}

export interface SkillCardItem {
  id: string;
  titleEn: string;
  titleBn: string;
  iconKey:
    | 'math'
    | 'canva'
    | 'powerpoint'
    | 'ai'
    | 'computer'
    | 'troubleshooting'
    | 'content'
    | 'tech';
}

export interface AwardItem {
  id: string;
  eventEn: string;
  eventBn: string;
  titleEn: string;
  titleBn: string;
  recognitionEn: string;
  recognitionBn: string;
  certificateImageUrl: string | null;
}

export interface TeachingResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  description: string;
  thumbnailUrl: string | null;
  fileDataUrl?: string;
  fileName?: string;
  externalUrl?: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  caption: string;
  imageUrl: string | null;
}

export interface ContactInfo {
  email: string;
  mobile: string;
  facebook: string;
  youtube: string;
}

export interface PortfolioState {
  portraitUrl: string | null;
  cvFileDataUrl: string | null;
  cvFileName: string | null;
  aboutParagraphsBn: string[];
  qualifications: QualificationItem[];
  trainings: TrainingItem[];
  awards: AwardItem[];
  resources: TeachingResourceItem[];
  gallery: GalleryItem[];
  contact: ContactInfo;
}
