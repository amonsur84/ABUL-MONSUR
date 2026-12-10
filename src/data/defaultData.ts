import {
  GalleryCategory,
  PortfolioState,
  ResourceCategory,
  SkillCardItem,
} from '../types/portfolio';

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'Mathematics Presentations',
  'Educational Videos',
  'Infographics',
  'PDF Learning Materials',
  'Lesson Plans',
  'Digital Teaching Resources',
  'AI-Generated Educational Content',
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Classroom Teaching',
  'Training Activities',
  'Educational Events',
  'Certificates and Awards',
  'School Activities',
];

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'sk-math',
    titleEn: 'Mathematics Teaching',
    titleBn: 'গণিত পাঠদান',
    iconKey: 'math',
  },
  {
    id: 'sk-canva',
    titleEn: 'Canva Design',
    titleBn: 'ক্যানভা ডিজাইন',
    iconKey: 'canva',
  },
  {
    id: 'sk-ppt',
    titleEn: 'Microsoft PowerPoint',
    titleBn: 'মাইক্রোসফট পাওয়ারপয়েন্ট',
    iconKey: 'powerpoint',
  },
  {
    id: 'sk-ai',
    titleEn: 'Artificial Intelligence Tools',
    titleBn: 'কৃত্রিম বুদ্ধিমত্তা (AI) টুলস',
    iconKey: 'ai',
  },
  {
    id: 'sk-comp',
    titleEn: 'Computer Application',
    titleBn: 'কম্পিউটার অ্যাপ্লিকেশন',
    iconKey: 'computer',
  },
  {
    id: 'sk-trouble',
    titleEn: 'Computer Troubleshooting',
    titleBn: 'কম্পিউটার ট্রাবলশুটিং',
    iconKey: 'troubleshooting',
  },
  {
    id: 'sk-content',
    titleEn: 'Digital Educational Content Creation',
    titleBn: 'ডিজিটাল শিক্ষা কনটেন্ট তৈরি',
    iconKey: 'content',
  },
  {
    id: 'sk-tech',
    titleEn: 'Technology-Based Teaching',
    titleBn: 'প্রযুক্তিনির্ভর পাঠদান',
    iconKey: 'tech',
  },
];

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  portraitUrl: null,
  cvFileDataUrl: null,
  cvFileName: null,
  aboutParagraphsBn: [
    'আমার শিক্ষকতার মূল লক্ষ্য হলো শিক্ষার্থীদের শুধু পাঠ্যবইয়ের জ্ঞান প্রদান করা নয়, বরং তাদের নৈতিকতা, সততা, সৃজনশীলতা ও বাস্তবমুখী দক্ষতা অর্জনে সহায়তা করা।',
    'আমি বিশ্বাস করি, একজন শিক্ষক কেবল জ্ঞান প্রদানকারী নন, বরং তিনি শিক্ষার্থীদের সঠিক পথের দিশারি ও অনুপ্রেরণার উৎস।',
    'আমার শিক্ষকতা দর্শন হলো শিক্ষার্থীবান্ধব, আনন্দদায়ক ও অংশগ্রহণমূলক শিক্ষার পরিবেশ তৈরি করা, যেখানে প্রত্যেক শিক্ষার্থী নিজের মেধা ও যোগ্যতা বিকাশের সুযোগ পাবে।',
    'আমি নতুন কিছু শেখা, জ্ঞান অর্জন, প্রযুক্তির ব্যবহার এবং শিক্ষাদানের আধুনিক পদ্ধতি সম্পর্কে জানতে আগ্রহী।',
    'আমার স্বপ্ন হলো একজন আদর্শ, দক্ষ ও মানবিক শিক্ষক হিসেবে শিক্ষার্থীদের জীবনে ইতিবাচক পরিবর্তন আনা এবং একটি শিক্ষিত, নৈতিক ও উন্নত সমাজ গঠনে ভূমিকা রাখা।',
  ],
  qualifications: [
    {
      id: 'qual-bsc',
      degreeEn: 'BSc',
      degreeBn: 'বিএসসি (BSc)',
      standingEn: 'First Class',
      standingBn: 'প্রথম শ্রেণি',
    },
    {
      id: 'qual-msc',
      degreeEn: 'MSc',
      degreeBn: 'এমএসসি (MSc)',
      standingEn: 'Second Class',
      standingBn: 'দ্বিতীয় শ্রেণি',
    },
    {
      id: 'qual-bed',
      degreeEn: 'BEd',
      degreeBn: 'বিএড (BEd)',
      standingEn: 'First Class',
      standingBn: 'প্রথম শ্রেণি',
    },
  ],
  trainings: [
    { id: 'tr-1', titleEn: 'ICT Training', titleBn: 'আইসিটি প্রশিক্ষণ (ICT Training)' },
    { id: 'tr-2', titleEn: 'AI Training', titleBn: 'এআই প্রশিক্ষণ (AI Training)' },
    {
      id: 'tr-3',
      titleEn: 'Digital Content Creation',
      titleBn: 'ডিজিটাল কনটেন্ট তৈরি',
    },
    { id: 'tr-4', titleEn: 'BTT on ICT', titleBn: 'বিটিটি অন আইসিটি (BTT on ICT)' },
    { id: 'tr-5', titleEn: 'CPD for ICT', titleBn: 'সিপিডি ফর আইসিটি (CPD for ICT)' },
    { id: 'tr-6', titleEn: 'ICT Follow-up', titleBn: 'আইসিটি ফলো-আপ' },
    {
      id: 'tr-7',
      titleEn: 'Subject Based Training Course',
      titleBn: 'বিষয়ভিত্তিক প্রশিক্ষণ কোর্স',
    },
    {
      id: 'tr-8',
      titleEn: 'Troubleshooting Course',
      titleBn: 'ট্রাবলশুটিং কোর্স',
    },
    {
      id: 'tr-9',
      titleEn: 'Computer Application',
      titleBn: 'কম্পিউটার অ্যাপ্লিকেশন',
    },
  ],
  awards: [
    {
      id: 'aw-2018',
      eventEn: 'National Education Week – 2018',
      eventBn: 'জাতীয় শিক্ষা সপ্তাহ – ২০১৮',
      titleEn: 'Best Teacher (Madrasa Category)',
      titleBn: 'শ্রেষ্ঠ শিক্ষক (মাদ্রাসা ক্যাটাগরি)',
      recognitionEn: 'Awarded by the Upazila Nirbahi Officer, Barhatta.',
      recognitionBn: 'উপজেলা নির্বাহী অফিসার, বারহাট্টা কর্তৃক প্রদত্ত।',
      certificateImageUrl: null,
    },
  ],
  resources: [],
  gallery: [
    {
      id: 'gal-1',
      category: 'Classroom Teaching',
      caption: 'Classroom Teaching',
      imageUrl: null,
    },
    {
      id: 'gal-2',
      category: 'Training Activities',
      caption: 'Training Activities',
      imageUrl: null,
    },
    {
      id: 'gal-3',
      category: 'Educational Events',
      caption: 'Educational Events',
      imageUrl: null,
    },
    {
      id: 'gal-4',
      category: 'Certificates and Awards',
      caption: 'Certificates and Awards',
      imageUrl: null,
    },
    {
      id: 'gal-5',
      category: 'School Activities',
      caption: 'School Activities',
      imageUrl: null,
    },
  ],
  contact: {
    email: '',
    mobile: '',
    facebook: '',
    youtube: '',
  },
};
