import type { BilingualText } from '../i18n/types';

export type GalleryCategory = 'all' | 'awakening' | 'struggle' | 'victory' | 'monuments' | 'illustrations';

export interface GalleryItem {
  id: string;
  src: string;
  title: BilingualText;
  date: BilingualText;
  location: BilingualText;
  category: Exclude<GalleryCategory, 'all'>;
  mediaType: 'archival' | 'illustration';
  caption: BilingualText;
  alt: BilingualText;
  credit: BilingualText;
  sourceUrl: string;
  aspect?: 'landscape' | 'square' | 'wide';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-surrender-main',
    src: '/images/archive/surrender-1971.jpg',
    title: { en: 'Signing the Instrument of Surrender', bn: 'আত্মসমর্পণ দলিলে স্বাক্ষর' },
    date: { en: '16 December 1971', bn: '১৬ ডিসেম্বর ১৯৭১' },
    location: { en: 'Ramna Race Course, Dhaka', bn: 'রমনা রেসকোর্স, ঢাকা' },
    category: 'victory',
    mediaType: 'archival',
    caption: {
      en: 'Lt. Gen. A.A.K. Niazi (right) signing the Instrument of Surrender beside Lt. Gen. Jagjit Singh Aurora (seated left), marking the formal end of the Liberation War of 1971.',
      bn: '১৬ ডিসেম্বর ১৯৭১ ঢাকার রমনা রেসকোর্সে লে. জে. জগজিৎ সিং অরোরার পাশে বসে আত্মসমর্পণ দলিলে স্বাক্ষর করছেন লে. জে. এ. এ. কে. নিয়াজী—যার মধ্য দিয়ে চূড়ান্ত বিজয় অর্জিত হয়।',
    },
    alt: {
      en: 'Archival black-and-white photograph of Lt. Gen. Niazi and Lt. Gen. Aurora at the signing table on 16 December 1971 in Dhaka with the Bangladesh flag flying behind',
      bn: '১৬ ডিসেম্বর ১৯৭১ ঢাকায় আত্মসমর্পণ দলিলে স্বাক্ষর মুহূর্তের ঐতিহাসিক সাদা-কালো আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph · Public Domain / Wikimedia Commons collection',
      bn: 'ঐতিহাসিক আলোকচিত্র · উইকিমিডিয়া কমন্স সংগ্রহ',
    },
    sourceUrl: 'https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender',
    aspect: 'landscape',
  },
  {
    id: 'gal-march7',
    src: '/images/archive/march-7-speech-1971.jpg',
    title: { en: 'The Historic 7 March Address', bn: 'ঐতিহাসিক ৭ই মার্চের ভাষণ' },
    date: { en: '7 March 1971', bn: '৭ই মার্চ ১৯৭১' },
    location: { en: 'Ramna Race Course, Dhaka', bn: 'রমনা রেসকোর্স, ঢাকা' },
    category: 'struggle',
    mediaType: 'archival',
    caption: {
      en: 'Sheikh Mujibur Rahman addresses a sea of over one million citizens at Ramna Race Course in a 19-minute extempore speech inscribed in UNESCO’s Memory of the World Register (2017).',
      bn: 'রমনা রেসকোর্স ময়দানে দশ লক্ষাধিক মানুষের জনসমুদ্রে বঙ্গবন্ধু শেখ মুজিবুর রহমানের ১৯ মিনিটের ঐতিহাসিক ভাষণ, যা ২০১৭ সালে ইউনেস্কোর বিশ্ব প্রামাণ্য ঐতিহ্যে যুক্ত হয়।',
    },
    alt: {
      en: 'Archival photograph of Sheikh Mujibur Rahman raising his hand while speaking before a vast crowd on 7 March 1971',
      bn: '৭ই মার্চ ১৯৭১ জনসমুদ্রে ভাষণরত শেখ মুজিবুর রহমানের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph · PID / Liberation War Archive',
      bn: 'ঐতিহাসিক আলোকচিত্র · পিআইডি / মুক্তিযুদ্ধ আর্কাইভ',
    },
    sourceUrl: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
    aspect: 'wide',
  },
  {
    id: 'gal-mukti-boats',
    src: '/images/archive/mukti-bahini-boats-1971.webp',
    title: { en: 'Freedom Fighters on the Rivers', bn: 'নদীপথে মুক্তিযোদ্ধাদের যাত্রা' },
    date: { en: 'Monsoon 1971', bn: 'বর্ষা ১৯৭১' },
    location: { en: 'Bangladesh Inland Waterways', bn: 'বাংলাদেশের অভ্যন্তরীণ নৌপথ' },
    category: 'struggle',
    mediaType: 'archival',
    caption: {
      en: 'Young Mukti Bahini guerrilla fighters traveling across flooded rivers in wooden country boats during the 1971 monsoon campaign.',
      bn: '১৯৭১ সালের বর্ষাকালে কাঠের নৌকায় নদী পাড়ি দিয়ে অভিযানে অগ্রসর হচ্ছেন তরুণ মুক্তিযোদ্ধারা।',
    },
    alt: {
      en: 'Black-and-white archival photograph of Mukti Bahini fighters seated in long wooden boats moving across a misty Bengal river in 1971',
      bn: '১৯৭১ সালে কাঠের নৌকায় নদীপথে মুক্তিযোদ্ধাদের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph (1971) · Prothom Alo historical collection',
      bn: 'ঐতিহাসিক আলোকচিত্র (১৯৭১) · প্রথম আলো আর্কাইভ',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    aspect: 'landscape',
  },
  {
    id: 'gal-1952-rally',
    src: '/images/archive/language-movement-1952.jpg',
    title: { en: 'Language Movement Rally', bn: 'ভাষা আন্দোলনের মিছিল' },
    date: { en: '21 February 1952', bn: '২১ ফেব্রুয়ারি ১৯৫২' },
    location: { en: 'University of Dhaka', bn: 'ঢাকা বিশ্ববিদ্যালয় প্রাঙ্গণ' },
    category: 'awakening',
    mediaType: 'archival',
    caption: {
      en: 'Students assemble at Dhaka University on 21 February 1952 to demand official state recognition for the Bengali language.',
      bn: 'রাষ্ট্রভাষা বাংলার দাবিতে ১৯৫২ সালের ২১ ফেব্রুয়ারি ঢাকা বিশ্ববিদ্যালয় প্রাঙ্গণে সমবেত শিক্ষার্থীরা।',
    },
    alt: {
      en: 'Archival photograph of students lined up for a Language Movement protest at Dhaka University on 21 February 1952',
      bn: '২১ ফেব্রুয়ারি ১৯৫২ ঢাকা বিশ্ববিদ্যালয়ে ভাষা আন্দোলনের মিছিলের আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph · Wikimedia Commons',
      bn: 'ঐতিহাসিক আলোকচিত্র · উইকিমিডিয়া কমন্স',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
    aspect: 'landscape',
  },
  {
    id: 'gal-shaheed-minar-1953',
    src: '/images/archive/shaheed-minar-1953.png',
    title: { en: 'Early Shaheed Minar Memorial', bn: 'প্রথম দিককার শহীদ মিনার' },
    date: { en: '21 February 1953', bn: '২১ ফেব্রুয়ারি ১৯৫৩' },
    location: { en: 'Kala Bhaban, Dhaka University', bn: 'কলাভবন, ঢাকা বিশ্ববিদ্যালয়' },
    category: 'awakening',
    mediaType: 'archival',
    caption: {
      en: 'A commemorative Shaheed Minar erected at the University of Dhaka on the first anniversary of Ekushey, garlanded with flowers and hand-painted Bengali script.',
      bn: 'একুশের প্রথম বার্ষিকীতে ঢাকা বিশ্ববিদ্যালয়ে নির্মিত ও ফুলে সজ্জিত শহীদ স্মৃতিস্তম্ভ।',
    },
    alt: {
      en: '1953 black-and-white photograph of an early stone Shaheed Minar draped in flower garlands with Bengali tribute writing',
      bn: '১৯৫৩ সালের ২১ ফেব্রুয়ারি ঢাকা বিশ্ববিদ্যালয়ে নির্মিত শহীদ মিনারের সাদা-কালো আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph (21 Feb 1953) · Wikimedia Commons',
      bn: 'ঐতিহাসিক আলোকচিত্র (২১ ফেব্রুয়ারি ১৯৫৩) · উইকিমিডিয়া কমন্স',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Shaheed_Minar',
    aspect: 'square',
  },
  {
    id: 'gal-prabhatferi-1953',
    src: '/images/archive/prabhatferi-1953.jpg',
    title: { en: 'Prabhatferi Procession of 1953', bn: '১৯৫৩-এর প্রভাতফেরি' },
    date: { en: '21 February 1953', bn: '২১ ফেব্রুয়ারি ১৯৫৩' },
    location: { en: 'Dhaka', bn: 'ঢাকা' },
    category: 'awakening',
    mediaType: 'archival',
    caption: {
      en: 'Female students lead a solemn morning Prabhatferi procession through Dhaka on 21 February 1953 honoring the Language Movement martyrs.',
      bn: 'ভাষা শহীদদের স্মরণে ১৯৫৩ সালের ২১ ফেব্রুয়ারি ঢাকায় ছাত্রীদের নেতৃত্বে প্রভাতফেরি।',
    },
    alt: {
      en: 'Archival photograph of Bengali female students walking down a tree-lined avenue in Dhaka carrying a commemorative placard on 21 February 1953',
      bn: '২১ ফেব্রুয়ারি ১৯৫৩ ঢাকায় প্রভাতফেরিতে অংশ নেওয়া ছাত্রীদের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Ekush: Bhasa Andoloner Shachitra Itihas (1947–56) · CM Tarek Reza',
      bn: 'একুশ: ভাষা আন্দোলনের সচিত্র ইতিহাস (১৯৪৭–৫৬) · সি. এম. তারেক রেজা',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
    aspect: 'landscape',
  },
  {
    id: 'gal-shok-rally',
    src: '/images/archive/shok-rally-1952.jpg',
    title: { en: 'Day-After Mourning March', bn: '২২ ফেব্রুয়ারির শোক মিছিল' },
    date: { en: '22 February 1952', bn: '২২ ফেব্রুয়ারি ১৯৫২' },
    location: { en: 'Dhaka University Road', bn: 'ঢাকা বিশ্ববিদ্যালয় সড়ক' },
    category: 'awakening',
    mediaType: 'archival',
    caption: {
      en: 'Thousands march in grief and solidarity across Dhaka on 22 February 1952 following the previous day’s police shootings.',
      bn: '২১ ফেব্রুয়ারির গুলিবর্ষণের পরদিন ঢাকায় হাজারো মানুষের বিশাল শোক মিছিল।',
    },
    alt: {
      en: 'Archival black-and-white photograph of a dense crowd walking down Dhaka University road on 22 February 1952',
      bn: '২২ ফেব্রুয়ারি ১৯৫২ ঢাকায় বিশাল শোক মিছিলের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph · Wikimedia Commons',
      bn: 'ঐতিহাসিক আলোকচিত্র · উইকিমিডিয়া কমন্স',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
    aspect: 'landscape',
  },
  {
    id: 'gal-mujibnagar',
    src: '/images/archive/mujibnagar-oath-1971.webp',
    title: { en: 'Mujibnagar Government Oath Ceremony', bn: 'মুজিবনগর সরকারের শপথ গ্রহণ' },
    date: { en: '17 April 1971', bn: '১৭ এপ্রিল ১৯৭১' },
    location: { en: 'Baidyanathtala (Mujibnagar), Meherpur', bn: 'বৈদ্যনাথতলা (মুজিবনগর), মেহেরপুর' },
    category: 'struggle',
    mediaType: 'archival',
    caption: {
      en: 'Leaders of the Provisional Government of Bangladesh address citizens and international journalists under the mango grove of Baidyanathtala on 17 April 1971.',
      bn: '১৭ এপ্রিল ১৯৭১ মেহেরপুরের বৈদ্যনাথতলা আম্রকাননে দেশি-বিদেশি সাংবাদিক ও জনতার সামনে স্বাধীন বাংলাদেশের প্রথম সরকারের শপথ অনুষ্ঠান।',
    },
    alt: {
      en: 'Archival photograph showing the oath-taking ceremony of the Provisional Government of Bangladesh on 17 April 1971 surrounded by film cameras and citizens',
      bn: '১৭ এপ্রিল ১৯৭১ মুজিবনগর সরকারের শপথ অনুষ্ঠানের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph (17 April 1971) · Liberation War Archive',
      bn: 'ঐতিহাসিক আলোকচিত্র (১৭ এপ্রিল ১৯৭১) · মুক্তিযুদ্ধ আর্কাইভ',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    aspect: 'wide',
  },
  {
    id: 'gal-mukti-training',
    src: '/images/archive/mukti-bahini-training-1971.jpg',
    title: { en: 'Mukti Bahini Field Training', bn: 'মুক্তিবাহিনীর মাঠ পর্যায়ে প্রশিক্ষণ' },
    date: { en: '1971', bn: '১৯৭১' },
    location: { en: 'Bangladesh Liberation Training Camp', bn: 'মুক্তিযোদ্ধা প্রশিক্ষণ শিবির' },
    category: 'struggle',
    mediaType: 'archival',
    caption: {
      en: 'Ordinary youth training to defend their homeland during the nine-month Liberation War of 1971.',
      bn: '১৯৭১ সালের নয় মাসের মুক্তিযুদ্ধে দেশমাতৃকা রক্ষায় প্রশিক্ষণরত তরুণ মুক্তিযোদ্ধারা।',
    },
    alt: {
      en: 'Archival photograph of young Bangladeshi freedom fighters conducting field weapons training in 1971',
      bn: '১৯৭১ সালে খোলা মাঠে প্রশিক্ষণরত তরুণ মুক্তিযোদ্ধাদের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph (1971) · Liberation War Archive',
      bn: 'ঐতিহাসিক আলোকচিত্র (১৯৭১) · মুক্তিযুদ্ধ আর্কাইভ',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    aspect: 'wide',
  },
  {
    id: 'gal-refugees',
    src: '/images/archive/refugees-1971.jpg',
    title: { en: 'Displaced Families on the Road', bn: 'আশ্রয়ের সন্ধানে শরণার্থীর ঢল' },
    date: { en: '1971', bn: '১৯৭১' },
    location: { en: 'Border Relief Corridor', bn: 'সীমান্তবর্তী শরণার্থী পথ' },
    category: 'struggle',
    mediaType: 'archival',
    caption: {
      en: 'Approximately ten million civilians from East Bengal walked long roads toward refugee camps in India during 1971, triggering a major UNHCR-coordinated humanitarian relief effort.',
      bn: '১৯৭১ সালে প্রায় এক কোটি মানুষ সীমান্ত পেরিয়ে ভারতের শরণার্থী শিবিরে আশ্রয় নেন—যা ইতিহাসের অন্যতম বৃহৎ মানবিক সংকট সৃষ্টি করে।',
    },
    alt: {
      en: 'Archival black-and-white documentary photograph showing a long column of displaced East Bengali families walking along an unpaved road toward temporary shelters in 1971',
      bn: '১৯৭১ সালে কাঁচা পথ ধরে আশ্রয় শিবিরের দিকে হেঁটে চলা শরণার্থীদের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Documentary Photograph (1971) · Historical Relief Archive',
      bn: 'ঐতিহাসিক প্রামাণ্য আলোকচিত্র (১৯৭১) · শরণার্থী ত্রাণ আর্কাইভ',
    },
    sourceUrl: 'https://www.unhcr.org/news/stories/unhcr-honoured-bangladesh-helping-millions-1971-conflict',
    aspect: 'landscape',
  },
  {
    id: 'gal-surrender-wide',
    src: '/images/archive/surrender-signing-wide.jpg',
    title: { en: 'The Surrender Table — Dual Signatures', bn: 'আত্মসমর্পণের ঐতিহাসিক মুহূর্ত' },
    date: { en: '16 December 1971', bn: '১৬ ডিসেম্বর ১৯৭১' },
    location: { en: 'Ramna Race Course, Dhaka', bn: 'রমনা রেসকোর্স, ঢাকা' },
    category: 'victory',
    mediaType: 'archival',
    caption: {
      en: 'Lt. Gen. Jagjit Singh Aurora and Lt. Gen. A.A.K. Niazi seated side by side signing the surrender documents witnessed by allied officers including Group Capt. A.K. Khandker.',
      bn: 'বাংলাদেশ ও ভারতীয় যৌথ বাহিনীর কর্মকর্তাদের উপস্থিতিতে পাশাপাশি বসে আত্মসমর্পণ দলিলে স্বাক্ষর করছেন লে. জে. অরোরা ও লে. জে. নিয়াজী।',
    },
    alt: {
      en: 'Front-angle archival photograph of Lt. Gen. Aurora and Lt. Gen. Niazi signing the Instrument of Surrender in Dhaka on 16 December 1971',
      bn: '১৬ ডিসেম্বর ১৯৭১ সম্মুখ দিক থেকে তোলা আত্মসমর্পণ স্বাক্ষরের ঐতিহাসিক আলোকচিত্র',
    },
    credit: {
      en: 'Archival Photograph · Press Information Bureau / Wikimedia Commons',
      bn: 'ঐতিহাসিক আলোকচিত্র · প্রেস ইনফরমেশন ব্যুরো / উইকিমিডিয়া কমন্স',
    },
    sourceUrl: 'https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender',
    aspect: 'wide',
  },
  {
    id: 'gal-smriti-soudho',
    src: '/images/archive/smriti-soudho-savar.jpg',
    title: { en: 'National Martyrs’ Memorial (Jatiyo Smriti Soudho)', bn: 'জাতীয় স্মৃতিসৌধ, সাভার' },
    date: { en: 'Inaugurated 16 Dec 1982', bn: 'উদ্বোধন ১৬ ডিসেম্বর ১৯৮২' },
    location: { en: 'Savar, Dhaka', bn: 'সাভার, ঢাকা' },
    category: 'monuments',
    mediaType: 'archival',
    caption: {
      en: 'Seven nested triangular planes rising 150 feet above its reflecting pool—designed by architect Syed Mainul Hossain in eternal tribute to the martyrs of 1971.',
      bn: 'স্থপতি সৈয়দ মাইনুল হোসেনের নকশায় সাত জোড়া ত্রিভুজাকৃতি ফলক নিয়ে ১৫০ ফুট উঁচু জাতীয় স্মৃতিসৌধ, ১৯৭১-এর শহীদদের প্রতি চিরন্তন শ্রদ্ধা।',
    },
    alt: {
      en: 'Photograph of the National Martyrs Memorial in Savar mirrored in a calm ceremonial water pool',
      bn: 'সাভারে অবস্থিত জাতীয় স্মৃতিসৌধ ও জলাধারে তার প্রতিবিম্বের আলোকচিত্র',
    },
    credit: {
      en: 'Contemporary Photograph · Savar, Bangladesh',
      bn: 'সমকালীন আলোকচিত্র · সাভার, বাংলাদেশ',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/National_Memorial',
    aspect: 'landscape',
  },
  {
    id: 'gal-sangsad',
    src: '/images/archive/sangsad-bhaban-dhaka.jpg',
    title: { en: 'Jatiyo Sangsad Bhaban at Dusk', bn: 'গোধূলিতে জাতীয় সংসদ ভবন' },
    date: { en: 'Completed 1982', bn: 'সম্পন্ন ১৯৮২' },
    location: { en: 'Sher-e-Bangla Nagar, Dhaka', bn: 'শেরেবাংলা নগর, ঢাকা' },
    category: 'monuments',
    mediaType: 'archival',
    caption: {
      en: 'Louis I. Kahn’s monumental National Parliament House mirrored in calm dusk water—an enduring emblem of independent Bangladesh’s modern architectural spirit.',
      bn: 'স্থপতি লুই আই কানের নকশায় নির্মিত জাতীয় সংসদ ভবন—স্বাধীন বাংলাদেশের আধুনিক স্থাপত্য ও গণতান্ত্রিক আকাঙ্ক্ষার প্রতীক।',
    },
    alt: {
      en: 'Fine-art dusk photograph of Jatiyo Sangsad Bhaban in Dhaka reflected across tranquil lake water',
      bn: 'গোধূলির শান্ত জলে প্রতিফলিত ঢাকার জাতীয় সংসদ ভবনের আলোকচিত্র',
    },
    credit: {
      en: 'Architectural Photograph · SOS Brutalism / ArchiMedia collection',
      bn: 'স্থাপত্য আলোকচিত্র · আর্কাইভাল সংগ্রহ',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Jatiya_Sangsad_Bhaban',
    aspect: 'landscape',
  },
  {
    id: 'gal-shaheed-minar-modern',
    src: '/images/archive/central-shaheed-minar.jpg',
    title: { en: 'Central Shaheed Minar on Ekushey', bn: 'একুশের প্রভাতে কেন্দ্রীয় শহীদ মিনার' },
    date: { en: 'Contemporary', bn: 'সমকালীন' },
    location: { en: 'Dhaka', bn: 'ঢাকা' },
    category: 'monuments',
    mediaType: 'archival',
    caption: {
      en: 'Designed by sculptor Hamidur Rahman, the Central Shaheed Minar glows beneath floral tributes every 21 February.',
      bn: 'ভাস্কর হামিদুর রহমানের নকশায় নির্মিত কেন্দ্রীয় শহীদ মিনার প্রতি বছর ২১ ফেব্রুয়ারি ফুলে ফুলে ভরে ওঠে।',
    },
    alt: {
      en: 'Photograph of the Central Shaheed Minar in Dhaka framed with a bold crimson sun disc and floral wreaths',
      bn: 'লাল সূর্য ও পুষ্পস্তবকে সজ্জিত ঢাকার কেন্দ্রীয় শহীদ মিনারের আলোকচিত্র',
    },
    credit: {
      en: 'Photograph · Sudipto Shaheen (Flickr CC)',
      bn: 'আলোকচিত্র · সুদীপ্ত শাহীন (ক্রিয়েটিভ কমন্স)',
    },
    sourceUrl: 'https://en.banglapedia.org/index.php/Shaheed_Minar',
    aspect: 'landscape',
  },
  {
    id: 'gal-ill-ch1',
    src: '/images/scenes/ch01-land.jpg',
    title: { en: 'Plate I — Riverine Bengal at Twilight', bn: 'চিত্রপট ১ — গোধূলির নদীমাতৃক বাংলা' },
    date: { en: 'Original Artwork', bn: 'মৌলিক শিল্পকর্ম' },
    location: { en: 'Chapter 01 Environment', bn: 'অধ্যায় ০১ পরিবেশচিত্র' },
    category: 'illustrations',
    mediaType: 'illustration',
    caption: {
      en: 'Bespoke editorial matte painting created for Chapter 01, depicting traditional wooden country boats and twilight mist over the Bengal delta.',
      bn: 'প্রথম অধ্যায়ের জন্য নির্মিত মৌলিক শিল্পকর্ম—বাংলার নদী, পালতোলা নৌকা ও গোধূলির কুয়াশা।',
    },
    alt: {
      en: 'Editorial digital illustration of twilight riverine Bengal with wooden boats and fireflies',
      bn: 'নদী, নৌকা ও জোনাকির আলোয় গোধূলির বাংলার মৌলিক শিল্পকর্ম',
    },
    credit: {
      en: 'Original Editorial Illustration · 16 December Digital Museum',
      bn: 'মৌলিক শিল্পকর্ম · ১৬ ডিসেম্বর ডিজিটাল জাদুঘর',
    },
    sourceUrl: '#home',
    aspect: 'wide',
  },
  {
    id: 'gal-ill-ch4',
    src: '/images/scenes/ch04-sacrifice.jpg',
    title: { en: 'Plate IV — Floating Memorial Lamps', bn: 'চিত্রপট ৪ — ভাসমান স্মরণপ্রদীপ' },
    date: { en: 'Original Artwork', bn: 'মৌলিক শিল্পকর্ম' },
    location: { en: 'Chapter 04 Environment', bn: 'অধ্যায় ০৪ পরিবেশচিত্র' },
    category: 'illustrations',
    mediaType: 'illustration',
    caption: {
      en: 'Solemn monochrome tribute illustration created for Chapter 04, depicting earthen oil lamps (prodip) drifting across tranquil dark water.',
      bn: 'চতুর্থ অধ্যায়ের জন্য নির্মিত শ্রদ্ধাঞ্জলি শিল্পকর্ম—শান্ত জলে ভাসমান মাটির প্রদীপ।',
    },
    alt: {
      en: 'Editorial digital illustration of glowing earthen oil lamps floating on dark misty water',
      bn: 'কালো শান্ত জলে ভাসমান প্রদীপের মৌলিক শিল্পকর্ম',
    },
    credit: {
      en: 'Original Editorial Illustration · 16 December Digital Museum',
      bn: 'মৌলিক শিল্পকর্ম · ১৬ ডিসেম্বর ডিজিটাল জাদুঘর',
    },
    sourceUrl: '#home',
    aspect: 'wide',
  },
  {
    id: 'gal-ill-ch6',
    src: '/images/scenes/ch06-legacy.jpg',
    title: { en: 'Plate VI — Dawn of Modern Bangladesh', bn: 'চিত্রপট ৬ — আগামীর বাংলাদেশের ভোর' },
    date: { en: 'Original Artwork', bn: 'মৌলিক শিল্পকর্ম' },
    location: { en: 'Chapter 06 Environment', bn: 'অধ্যায় ০৬ পরিবেশচিত্র' },
    category: 'illustrations',
    mediaType: 'illustration',
    caption: {
      en: 'Panoramic illustration uniting Jatiyo Sangsad Bhaban, delta bridge connectivity, and a rising dawn skyline for Chapter 06.',
      bn: 'ষষ্ঠ অধ্যায়ের জন্য নির্মিত শিল্পকর্ম—জাতীয় সংসদ ভবন, নদী সেতু ও উজ্জ্বল ভোরের আধুনিক শহর।',
    },
    alt: {
      en: 'Editorial digital illustration showing Jatiyo Sangsad Bhaban, a steel river bridge, and modern Dhaka under an emerald-crimson sunrise',
      bn: 'জাতীয় সংসদ ভবন, সেতু ও আধুনিক ঢাকার ভোরের মৌলিক শিল্পকর্ম',
    },
    credit: {
      en: 'Original Editorial Illustration · 16 December Digital Museum',
      bn: 'মৌলিক শিল্পকর্ম · ১৬ ডিসেম্বর ডিজিটাল জাদুঘর',
    },
    sourceUrl: '#home',
    aspect: 'wide',
  },
];
