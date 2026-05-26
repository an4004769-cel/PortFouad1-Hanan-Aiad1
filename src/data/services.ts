export interface Service {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: string;
  documents: {
    ar: string;
    en: string;
  }[];
  requiresInPerson: boolean;
}

export const services: Service[] = [
  {
    id: 'damaged-card',
    nameAr: 'استبدال البطاقة التالفة',
    nameEn: 'Damaged Card Replacement',
    descriptionAr: 'استبدال بطاقة التموين التالفة أو غير الصالحة للاستخدام',
    descriptionEn: 'Replace a damaged or non-functional ration card',
    icon: 'AlertCircle',
    documents: [
      { ar: 'الرقم القومي لافراد الاسرة ( صورة البطاقه او شهادات الميلاد )', en: 'National ID of family members (ID or birth certificates)' },
      { ar: 'صورة بطاقه التموين', en: 'Copy of ration card' },
      { ar: 'بطاقه التموين', en: 'Original ration card' }
    ],
    requiresInPerson: true
  },
  {
    id: 'lost-card',
    nameAr: 'استبدال البطاقة المفقودة',
    nameEn: 'Lost Card Replacement',
    descriptionAr: 'استبدال بطاقة التموين المفقودة مع إصدار بطاقة جديدة',
    descriptionEn: 'Replace a lost ration card with a new one',
    icon: 'SearchX',
    documents: [
      { ar: 'الرقم القومي لافراد الاسرة ( صورة البطاقه او شهادات الميلاد ) فقط', en: 'National ID of family members (ID or birth certificates) only' }
    ],
    requiresInPerson: true
  },
  {
    id: 'social-separation',
    nameAr: 'الفصل الاجتماعي',
    nameEn: 'Social Separation',
    descriptionAr: 'تحديث سجلات البطاقة',
    descriptionEn: 'Update card records',
    icon: 'Users',
    documents: [
      { ar: 'صورة من قسيمه الجواز كمبيوتر', en: 'Marriage certificate copy' },
      { ar: 'صور البطاقه ( الرقم القومي ) للزوج و الزوجه', en: 'National ID cards of husband and wife' },
      { ar: 'وصل النور', en: 'Electricity bill' }
    ],
    requiresInPerson: true
  },
  {
    id: 'add-family-member',
    nameAr: 'إضافة زوجة',
    nameEn: 'Add Spouse',
    descriptionAr: 'إضافة الزوجة إلى بطاقة التموين',
    descriptionEn: 'Add spouse to ration card',
    icon: 'UserPlus',
    documents: [
      { ar: 'صورة من قسيمه الجواز كمبيوتر', en: 'Marriage certificate copy' },
      { ar: 'صور البطاقه ( الرقم القومي ) للزوج و الزوجه', en: 'National ID cards of husband and wife' },
      { ar: 'صورة بطاقه التموين', en: 'Copy of ration card' }
    ],
    requiresInPerson: true
  },
  {
    id: 'death-deduction',
    nameAr: 'خصم الوفاه',
    nameEn: 'Death Deduction',
    descriptionAr: 'خصم الوفاه من بطاقة التموين وتحديث السجلات',
    descriptionEn: 'Deduct deceased person from ration card and update records',
    icon: 'FileText',
    documents: [
      { ar: 'صورة من شهادة الوفاة', en: 'Death certificate copy' },
      { ar: 'صورة البطاقه ( الرقم القومي لصاحب البطاقه )', en: 'National ID of card holder' },
      { ar: 'صورة بطاقه التموين', en: 'Copy of ration card' }
    ],
    requiresInPerson: true
  },
  {
    id: 'travel-deduction',
    nameAr: 'خصم سفر الخارج',
    nameEn: 'Travel Deduction',
    descriptionAr: 'خصم المسافرين من بطاقة التموين أثناء السفر',
    descriptionEn: 'Deduct travelers from ration card during travel',
    icon: 'Plane',
    documents: [
      { ar: 'صورة البطاقه ( الرقم القومي لصاحب البطاقه )', en: 'National ID of card holder' },
      { ar: 'صورة بطاقه التموين', en: 'Copy of ration card' },
      { ar: 'صورة من تأشيرة السفر', en: 'Travel visa copy' },
      { ar: 'صورة من جواز السفر', en: 'Passport copy' }
    ],
    requiresInPerson: true
  },
  {
    id: 'card-activation',
    nameAr: 'تفعيل البطاقة',
    nameEn: 'Card Activation',
    descriptionAr: 'يرجي التوجه اللي المركز لتفعيل البطاقه',
    descriptionEn: 'Please visit the center to activate the card',
    icon: 'CheckCircle',
    documents: [],
    requiresInPerson: true
  }
];

export const getServiceById = (id: string): Service | undefined => {
  return services.find(service => service.id === id);
};
