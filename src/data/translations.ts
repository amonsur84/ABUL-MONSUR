import { GalleryCategory, Language, ResourceCategory } from '../types/portfolio';

export const RESOURCE_CATEGORY_LABELS: Record<
  ResourceCategory,
  { en: string; bn: string }
> = {
  'Mathematics Presentations': {
    en: 'Mathematics Presentations',
    bn: 'গণিত প্রেজেন্টেশন',
  },
  'Educational Videos': {
    en: 'Educational Videos',
    bn: 'শিক্ষামূলক ভিডিও',
  },
  Infographics: {
    en: 'Infographics',
    bn: 'ইনফোগ্রাফিক্স',
  },
  'PDF Learning Materials': {
    en: 'PDF Learning Materials',
    bn: 'পিডিএফ শিক্ষা উপকরণ',
  },
  'Lesson Plans': {
    en: 'Lesson Plans',
    bn: 'পাঠ পরিকল্পনা',
  },
  'Digital Teaching Resources': {
    en: 'Digital Teaching Resources',
    bn: 'ডিজিটাল শিক্ষা উপকরণ',
  },
  'AI-Generated Educational Content': {
    en: 'AI-Generated Educational Content',
    bn: 'এআই-নির্মিত শিক্ষা কনটেন্ট',
  },
};

export const GALLERY_CATEGORY_LABELS: Record<
  GalleryCategory,
  { en: string; bn: string }
> = {
  'Classroom Teaching': {
    en: 'Classroom Teaching',
    bn: 'শ্রেণিকক্ষে পাঠদান',
  },
  'Training Activities': {
    en: 'Training Activities',
    bn: 'প্রশিক্ষণ কার্যক্রম',
  },
  'Educational Events': {
    en: 'Educational Events',
    bn: 'শিক্ষামূলক অনুষ্ঠান',
  },
  'Certificates and Awards': {
    en: 'Certificates and Awards',
    bn: 'সনদপত্র ও পুরস্কার',
  },
  'School Activities': {
    en: 'School Activities',
    bn: 'বিদ্যালয় কার্যক্রম',
  },
};

export const UI_TEXT: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      experience: string;
      skills: string;
      resources: string;
      gallery: string;
      contactMe: string;
    };
    hero: {
      greeting: string;
      name: string;
      title: string;
      institution: string;
      location: string;
      taglineEn: string;
      taglineBn: string;
      btnAbout: string;
      btnExplore: string;
      btnCv: string;
      btnContact: string;
      uploadPhoto: string;
      usePlaceholder: string;
      photoPlaceholderTitle: string;
      photoPlaceholderHint: string;
      guideButton: string;
    };
    about: {
      kicker: string;
      heading: string;
      editBtn: string;
      saveBtn: string;
      cancelBtn: string;
      translationHeading: string;
      translationParagraphs: string[];
    };
    qualifications: {
      kicker: string;
      heading: string;
      subtitle: string;
    };
    experience: {
      kicker: string;
      heading: string;
      counterValue: string;
      counterLabel: string;
      positionLabel: string;
      positionValue: string;
      institutionLabel: string;
      institutionValue: string;
    };
    training: {
      kicker: string;
      heading: string;
      subtitle: string;
      addBtn: string;
      removeBtn: string;
    };
    skills: {
      kicker: string;
      heading: string;
      subtitle: string;
    };
    awards: {
      kicker: string;
      heading: string;
      awardLabel: string;
      recognitionLabel: string;
      uploadCert: string;
      replaceCert: string;
      certPlaceholder: string;
      addAward: string;
      editAward: string;
    };
    resources: {
      kicker: string;
      heading: string;
      subtitle: string;
      all: string;
      addBtn: string;
      emptyTitle: string;
      emptyBody: string;
      downloadFile: string;
      openLink: string;
    };
    gallery: {
      kicker: string;
      heading: string;
      subtitle: string;
      all: string;
      addPhoto: string;
      replacePhoto: string;
      placeholderText: string;
      uploadHint: string;
    };
    contact: {
      kicker: string;
      heading: string;
      subtitle: string;
      infoTitle: string;
      editInfo: string;
      nameLabel: string;
      designationLabel: string;
      institutionLabel: string;
      addressLabel: string;
      emailLabel: string;
      mobileLabel: string;
      facebookLabel: string;
      youtubeLabel: string;
      formTitle: string;
      visitorName: string;
      emailAddress: string;
      subject: string;
      message: string;
      sendButton: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
    };
    footer: {
      brandTitle: string;
      brandSubtitle: string;
      institution: string;
      location: string;
      tagline: string;
      copyright: string;
      backToTop: string;
      guideLink: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      resources: 'Resources',
      gallery: 'Gallery',
      contactMe: 'Contact Me',
    },
    hero: {
      greeting: 'Hello, I am',
      name: 'Abul Monsur',
      title: 'Assistant Teacher | Mathematics',
      institution: 'Rajnagar High School',
      location: 'Kalmakanda, Netrokona, Bangladesh.',
      taglineEn:
        'Empowering Students Through Mathematics, Technology and Creative Learning.',
      taglineBn:
        'গণিত, প্রযুক্তি ও সৃজনশীল শিক্ষার মাধ্যমে আলোকিত ভবিষ্যৎ গড়ার প্রত্যয়ে।',
      btnAbout: 'About Me',
      btnExplore: 'Explore My Work',
      btnCv: 'Download CV',
      btnContact: 'Contact Me',
      uploadPhoto: 'Upload / Replace Photo',
      usePlaceholder: 'Reset Placeholder',
      photoPlaceholderTitle: 'Profile Photo Placeholder',
      photoPlaceholderHint: 'Click below to upload your portrait image',
      guideButton: 'Owner Edit Guide',
    },
    about: {
      kicker: 'About Me',
      heading: 'Teaching Philosophy & Personal Statement',
      editBtn: 'Edit Statement',
      saveBtn: 'Save',
      cancelBtn: 'Cancel',
      translationHeading: 'English Summary of Teaching Philosophy',
      translationParagraphs: [
        'The primary goal of my teaching is not merely delivering textbook knowledge, but helping students cultivate morality, integrity, creativity, and practical life skills.',
        'I believe a teacher is not just a provider of information, but a guide toward the right path and a source of inspiration for students.',
        'My teaching philosophy centers on creating a student-friendly, joyful, and participatory learning environment where every learner has the opportunity to develop their talents and potential.',
        'I am passionate about continuous learning, exploring educational technology, and adopting modern pedagogical methods.',
        'My aspiration is to serve as an ideal, capable, and compassionate educator who brings positive transformation to students’ lives and contributes to building an educated, ethical, and progressive society.',
      ],
    },
    qualifications: {
      kicker: 'Academic Background',
      heading: 'Educational Qualifications',
      subtitle:
        'Verified academic credentials supporting secondary mathematics instruction.',
    },
    experience: {
      kicker: 'Professional Journey',
      heading: 'Professional Experience',
      counterValue: '12+',
      counterLabel: 'Years of Teaching Experience',
      positionLabel: 'Current Position',
      positionValue: 'Assistant Teacher (Mathematics)',
      institutionLabel: 'Institution',
      institutionValue: 'Rajnagar High School, Kalmakanda, Netrokona.',
    },
    training: {
      kicker: 'Continuous Development',
      heading: 'Professional Training',
      subtitle:
        'Completed professional development courses in ICT, AI, digital content creation, and subject-based pedagogy.',
      addBtn: 'Add Training',
      removeBtn: 'Remove',
    },
    skills: {
      kicker: 'Core Competencies',
      heading: 'Professional Skills',
      subtitle:
        'Instructional, creative design, and technology competencies applied in modern classroom teaching.',
    },
    awards: {
      kicker: 'Honors & Recognition',
      heading: 'Achievements and Awards',
      awardLabel: 'Award',
      recognitionLabel: 'Recognition',
      uploadCert: 'Upload Certificate Image',
      replaceCert: 'Replace Certificate',
      certPlaceholder: 'Certificate Image Placeholder',
      addAward: 'Add Award',
      editAward: 'Edit Award',
    },
    resources: {
      kicker: 'Teaching Resources',
      heading: 'Educational Resource Gallery',
      subtitle:
        'Presentations, videos, infographics, PDF materials, lesson plans, and AI-assisted teaching content.',
      all: 'All Categories',
      addBtn: 'Upload Resource',
      emptyTitle: 'No Teaching Resources Uploaded Yet',
      emptyBody:
        'Actual mathematics presentations, lesson plans, videos, infographics, and PDF study materials will appear here once uploaded. Click "Upload Resource" to add your first item.',
      downloadFile: 'Download File',
      openLink: 'Open Resource Link',
    },
    gallery: {
      kicker: 'Photo Gallery',
      heading: 'Moments from Classroom & School Life',
      subtitle:
        'Replaceable photo slots for classroom teaching, training sessions, school events, and certificates.',
      all: 'All Photos',
      addPhoto: 'Add Photo Slot',
      replacePhoto: 'Upload / Replace',
      placeholderText: 'Photo Placeholder',
      uploadHint: 'Click Upload to add a real photograph',
    },
    contact: {
      kicker: 'Get in Touch',
      heading: 'Contact Information & Message',
      subtitle:
        'Reach out for academic discussions, digital education collaboration, or school inquiries.',
      infoTitle: 'Educator Contact Details',
      editInfo: 'Edit Contact Links',
      nameLabel: 'Name',
      designationLabel: 'Designation',
      institutionLabel: 'Institution',
      addressLabel: 'Address',
      emailLabel: 'Email',
      mobileLabel: 'Mobile',
      facebookLabel: 'Facebook',
      youtubeLabel: 'YouTube',
      formTitle: 'Send a Direct Message',
      visitorName: 'Visitor Name',
      emailAddress: 'Email Address',
      subject: 'Subject',
      message: 'Message',
      sendButton: 'Send Message',
      successTitle: 'Message Prepared Safely',
      successBody:
        'Thank you for reaching out. Your message has been validated and recorded locally.',
      sendAnother: 'Send Another Message',
    },
    footer: {
      brandTitle: 'Abul Monsur',
      brandSubtitle: 'Mathematics Teacher | Digital Educator',
      institution: 'Rajnagar High School',
      location: 'Kalmakanda, Netrokona, Bangladesh.',
      tagline: 'Learn • Inspire • Innovate • Educate',
      copyright: 'Copyright © 2026 Abul Monsur. All Rights Reserved.',
      backToTop: 'Back to top',
      guideLink: 'How to Edit & Upload Content',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      about: 'পরিচিতি',
      experience: 'অভিজ্ঞতা',
      skills: 'দক্ষতা',
      resources: 'শিক্ষা উপকরণ',
      gallery: 'গ্যালারি',
      contactMe: 'যোগাযোগ',
    },
    hero: {
      greeting: 'হ্যালো, আমি',
      name: 'আবুল মনসুর',
      title: 'সহকারী শিক্ষক | গণিত',
      institution: 'রাজনগর উচ্চ বিদ্যালয়',
      location: 'কলমাকান্দা, নেত্রকোনা, বাংলাদেশ।',
      taglineEn:
        'Empowering Students Through Mathematics, Technology and Creative Learning.',
      taglineBn:
        'গণিত, প্রযুক্তি ও সৃজনশীল শিক্ষার মাধ্যমে আলোকিত ভবিষ্যৎ গড়ার প্রত্যয়ে।',
      btnAbout: 'আমার সম্পর্কে',
      btnExplore: 'কাজ দেখুন',
      btnCv: 'সিভি ডাউনলোড',
      btnContact: 'যোগাযোগ করুন',
      uploadPhoto: 'ছবি আপলোড / পরিবর্তন',
      usePlaceholder: 'প্লেসহোল্ডারে ফিরুন',
      photoPlaceholderTitle: 'প্রোফাইল ছবি প্লেসহোল্ডার',
      photoPlaceholderHint: 'আপনার ছবি যুক্ত করতে নিচের বোতামে ক্লিক করুন',
      guideButton: 'সম্পাদনা নির্দেশিকা',
    },
    about: {
      kicker: 'আমার সম্পর্কে',
      heading: 'শিক্ষকতা দর্শন ও ব্যক্তিগত বক্তব্য',
      editBtn: 'বক্তব্য সম্পাদনা',
      saveBtn: 'সংরক্ষণ করুন',
      cancelBtn: 'বাতিল',
      translationHeading: 'ইংরেজি সারসংক্ষেপ',
      translationParagraphs: [],
    },
    qualifications: {
      kicker: 'শিক্ষাগত যোগ্যতা',
      heading: 'প্রাতিষ্ঠানিক ডিগ্রি ও অর্জন',
      subtitle: 'মাধ্যমিক গণিত শিক্ষাদানে অর্জিত একাডেমিক যোগ্যতা।',
    },
    experience: {
      kicker: 'পেশাগত অভিজ্ঞতা',
      heading: 'শিক্ষকতার পথচলা',
      counterValue: '১২+',
      counterLabel: 'বছরের শিক্ষকতার অভিজ্ঞতা',
      positionLabel: 'বর্তমান পদবি',
      positionValue: 'সহকারী শিক্ষক (গণিত)',
      institutionLabel: 'কর্মস্থল',
      institutionValue: 'রাজনগর উচ্চ বিদ্যালয়, কলমাকান্দা, নেত্রকোনা।',
    },
    training: {
      kicker: 'পেশাগত উন্নয়ন',
      heading: 'পেশাগত প্রশিক্ষণসমূহ',
      subtitle:
        'আইসিটি, এআই, ডিজিটাল কনটেন্ট তৈরি এবং বিষয়ভিত্তিক প্রশিক্ষণ কোর্সসমূহ।',
      addBtn: 'প্রশিক্ষণ যোগ করুন',
      removeBtn: 'মুছুন',
    },
    skills: {
      kicker: 'মূল দক্ষতা',
      heading: 'পেশাগত দক্ষতা',
      subtitle:
        'আধুনিক শ্রেণিকক্ষ পরিচালনা, ডিজিটাল কনটেন্ট ও প্রযুক্তি-নির্ভর পাঠদানের দক্ষতা।',
    },
    awards: {
      kicker: 'স্বীকৃতি ও সম্মাননা',
      heading: 'অর্জন ও পুরস্কারসমূহ',
      awardLabel: 'পুরস্কার',
      recognitionLabel: 'স্বীকৃতি',
      uploadCert: 'সনদের ছবি আপলোড',
      replaceCert: 'সনদ পরিবর্তন করুন',
      certPlaceholder: 'সনদপত্রের ছবি প্লেসহোল্ডার',
      addAward: 'নতুন অর্জন যোগ',
      editAward: 'সম্পাদনা',
    },
    resources: {
      kicker: 'শিক্ষা উপকরণ',
      heading: 'শিক্ষামূলক রিসোর্স গ্যালারি',
      subtitle:
        'গণিত প্রেজেন্টেশন, শিক্ষামূলক ভিডিও, ইনফোগ্রাফিক্স, পিডিএফ, পাঠ পরিকল্পনা ও ডিজিটাল কনটেন্ট।',
      all: 'সকল বিভাগ',
      addBtn: 'উপকরণ আপলোড',
      emptyTitle: 'এখনো কোনো শিক্ষা উপকরণ আপলোড করা হয়নি',
      emptyBody:
        'প্রকৃত গণিত প্রেজেন্টেশন, পাঠ পরিকল্পনা, ভিডিও, ইনফোগ্রাফিক্স এবং পিডিএফ উপকরণ আপলোড করলে তা এখানে প্রদর্শিত হবে।',
      downloadFile: 'ফাইল ডাউনলোড',
      openLink: 'লিঙ্ক দেখুন',
    },
    gallery: {
      kicker: 'ফটো গ্যালারি',
      heading: 'শ্রেণিকক্ষ ও বিদ্যালয় জীবনের মুহূর্ত',
      subtitle:
        'শ্রেণিকক্ষে পাঠদান, প্রশিক্ষণ কার্যক্রম, অনুষ্ঠান ও সনদপত্রের প্রতিস্থাপনযোগ্য ছবির গ্যালারি।',
      all: 'সকল ছবি',
      addPhoto: 'নতুন ছবি যোগ',
      replacePhoto: 'ছবি আপলোড / পরিবর্তন',
      placeholderText: 'ছবির প্লেসহোল্ডার',
      uploadHint: 'প্রকৃত ছবি যুক্ত করতে আপলোড বোতামে ক্লিক করুন',
    },
    contact: {
      kicker: 'যোগাযোগ',
      heading: 'যোগাযোগের তথ্য ও বার্তা',
      subtitle:
        'শিক্ষামূলক সহযোগিতা, গণিত বিষয়ক পরামর্শ বা বিদ্যালয় সংক্রান্ত যেকোনো প্রয়োজনে যোগাযোগ করুন।',
      infoTitle: 'শিক্ষকের যোগাযোগের ঠিকানা',
      editInfo: 'যোগাযোগের তথ্য সম্পাদনা',
      nameLabel: 'নাম',
      designationLabel: 'পদবি',
      institutionLabel: 'প্রতিষ্ঠান',
      addressLabel: 'ঠিকানা',
      emailLabel: 'ইমেইল',
      mobileLabel: 'মোবাইল',
      facebookLabel: 'ফেসবুক',
      youtubeLabel: 'ইউটিউব',
      formTitle: 'সরাসরি বার্তা পাঠান',
      visitorName: 'আপনার নাম',
      emailAddress: 'ইমেইল ঠিকানা',
      subject: 'বিষয়',
      message: 'বার্তা',
      sendButton: 'বার্তা পাঠান',
      successTitle: 'বার্তাটি সফলভাবে প্রস্তুত হয়েছে',
      successBody:
        'যোগাযোগ করার জন্য ধন্যবাদ। আপনার বার্তাটি যাচাই করে সংরক্ষণ করা হয়েছে।',
      sendAnother: 'আরেকটি বার্তা লিখুন',
    },
    footer: {
      brandTitle: 'আবুল মনসুর',
      brandSubtitle: 'গণিত শিক্ষক | ডিজিটাল এডুকেটর',
      institution: 'রাজনগর উচ্চ বিদ্যালয়',
      location: 'কলমাকান্দা, নেত্রকোনা, বাংলাদেশ।',
      tagline: 'Learn • Inspire • Innovate • Educate',
      copyright: 'কপিরাইট © ২০২৬ আবুল মনসুর। সর্বস্বত্ব সংরক্ষিত।',
      backToTop: 'উপরে ফিরুন',
      guideLink: 'তথ্য ও ছবি সম্পাদনার নির্দেশিকা',
    },
  },
};
