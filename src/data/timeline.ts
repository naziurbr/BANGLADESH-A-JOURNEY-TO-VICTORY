import type { BilingualText } from '../i18n/types';

export interface TimelineEvent {
  id: string;
  year: string;
  date: BilingualText;
  era: 'roots' | 'awakening' | 'struggle' | 'victory' | 'legacy';
  title: BilingualText;
  summary: BilingualText;
  significance: BilingualText;
  sourceName: BilingualText;
  sourceUrl: string;
  chapterIndex: number;
  highlight?: boolean;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1947',
    year: '1947',
    date: { en: '14 August 1947', bn: '১৪ আগস্ট ১৯৪৭' },
    era: 'roots',
    title: { en: 'Partition of British India', bn: 'ব্রিটিশ ভারতের দেশভাগ' },
    summary: {
      en: 'East Bengal joins Pakistan as its eastern wing, separated by approximately 1,600 km of Indian territory from West Pakistan.',
      bn: 'পূর্ব বাংলা পাকিস্তানের পূর্বাঞ্চল হিসেবে যুক্ত হয়; পশ্চিম পাকিস্তানের সঙ্গে যার দূরত্ব ছিল প্রায় ১,৬০০ কিলোমিটার।',
    },
    significance: {
      en: 'Despite holding the demographic majority, East Bengal soon faces stark linguistic, political, military, and economic disparities.',
      bn: 'সংখ্যাগরিষ্ঠ জনসংখ্যা থাকা সত্ত্বেও অচিরেই পূর্ব বাংলা ভাষা, রাজনীতি, প্রশাসন ও অর্থনীতিতে গভীর বৈষম্যের মুখোমুখি হয়।',
    },
    sourceName: { en: 'Banglapedia', bn: 'বাংলাপিডিয়া' },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    chapterIndex: 0,
  },
  {
    id: 'tl-1948',
    year: '1948',
    date: { en: 'March 1948', bn: 'মার্চ ১৯৪৮' },
    era: 'awakening',
    title: { en: 'Early State Language Protests', bn: 'রাষ্ট্রভাষা আন্দোলনের সূচনা' },
    summary: {
      en: 'Students protest in Dhaka demanding Bengali as a state language alongside Urdu after official announcements favor Urdu alone.',
      bn: 'কেবল উর্দুকে রাষ্ট্রভাষা করার ঘোষণার প্রতিবাদে ঢাকায় ছাত্র-সমাজ বাংলার সমমর্যাদার দাবিতে আন্দোলন শুরু করে।',
    },
    significance: {
      en: 'Establishes the All-Party State Language Action Committee and cements student activism at the heart of Bengali civic life.',
      bn: 'সর্বদলীয় রাষ্ট্রভাষা সংগ্রাম পরিষদ গঠিত হয় এবং ছাত্র-আন্দোলন বাঙালির নাগরিক অধিকারের কেন্দ্রবিন্দুতে পরিণত হয়।',
    },
    sourceName: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
    chapterIndex: 1,
  },
  {
    id: 'tl-1952',
    year: '1952',
    date: { en: '21 February 1952', bn: '২১ ফেব্রুয়ারি ১৯৫২' },
    era: 'awakening',
    title: { en: 'Ekushey — Language Movement Martyrs', bn: 'একুশে ফেব্রুয়ারি — ভাষা শহীদ দিবস' },
    summary: {
      en: 'Police open fire on students defying Section 144 near Dhaka Medical College; Barkat, Rafiq, Jabbar, Salam, Shafiur, and others give their lives.',
      bn: '১৪৪ ধারা ভেঙে মিছিলরত শিক্ষার্থীদের ওপর পুলিশের গুলিতে বরকত, রফিক, জব্বার, সালাম, শফিউরসহ অনেকে শহীদ হন।',
    },
    significance: {
      en: 'Birth of modern Bengali national consciousness; recognized by UNESCO in 1999 as International Mother Language Day.',
      bn: 'আধুনিক বাঙালি জাতীয় চেতনার উন্মেষ ঘটে; ১৯৯৯ সালে ইউনেস্কো দিনটিকে আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা করে।',
    },
    sourceName: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
    chapterIndex: 1,
    highlight: true,
  },
  {
    id: 'tl-1954',
    year: '1954',
    date: { en: 'March 1954', bn: 'মার্চ ১৯৫৪' },
    era: 'awakening',
    title: { en: 'United Front Election Victory', bn: 'যুক্তফ্রন্টের ঐতিহাসিক বিজয়' },
    summary: {
      en: 'The opposition Jukto Front (United Front) wins a landslide in the East Bengal Legislative Assembly on its 21-point manifesto.',
      bn: '২১ দফা কর্মসূচির ভিত্তিতে পূর্ব বাংলা আইনসভা নির্বাচনে যুক্তফ্রন্ট নিরঙ্কুশ বিজয় অর্জন করে।',
    },
    significance: {
      en: 'Demonstrates East Bengal’s united democratic rejection of centralized rule, though the provincial cabinet is soon dismissed.',
      bn: 'কেন্দ্রীয় শাসনের বিরুদ্ধে পূর্ব বাংলার গণতান্ত্রিক ঐক্যের প্রকাশ ঘটে, যদিও অচিরেই প্রাদেশিক সরকার বরখাস্ত করা হয়।',
    },
    sourceName: { en: 'Banglapedia — United Front', bn: 'বাংলাপিডিয়া — যুক্তফ্রন্ট' },
    sourceUrl: 'https://en.banglapedia.org/index.php/United_Front',
    chapterIndex: 1,
  },
  {
    id: 'tl-1956',
    year: '1956',
    date: { en: '29 February 1956', bn: '২৯ ফেব্রুয়ারি ১৯৫৬' },
    era: 'awakening',
    title: { en: 'Bangla Recognized as State Language', bn: 'বাংলা রাষ্ট্রভাষার সাংবিধানিক স্বীকৃতি' },
    summary: {
      en: 'Pakistan’s first constitution (Article 214) officially adopts Bengali alongside Urdu as a state language.',
      bn: 'পাকিস্তানের প্রথম সংবিধানের ২১৪ নম্বর অনুচ্ছেদে উর্দুর পাশাপাশি বাংলাকে রাষ্ট্রভাষা হিসেবে স্বীকৃতি দেওয়া হয়।',
    },
    significance: {
      en: 'Fulfills the constitutional demand of the 1952 martyrs after years of sustained civic resistance.',
      bn: 'দীর্ঘ আন্দোলনের পর বায়ান্নর ভাষা শহীদদের সাংবিধানিক দাবি প্রতিষ্ঠিত হয়।',
    },
    sourceName: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
    chapterIndex: 1,
  },
  {
    id: 'tl-1966',
    year: '1966',
    date: { en: 'February 1966', bn: 'ফেব্রুয়ারি ১৯৬৬' },
    era: 'awakening',
    title: { en: 'The Six-Point Programme', bn: 'ঐতিহাসিক ছয় দফা কর্মসূচি' },
    summary: {
      en: 'Sheikh Mujibur Rahman presents the Six-Point demand calling for meaningful federal autonomy and economic self-management for East Pakistan.',
      bn: 'শেখ মুজিবুর রহমান পূর্ব পাকিস্তানের স্বায়ত্তশাসন ও অর্থনৈতিক অধিকারের দাবিতে ঐতিহাসিক ছয় দফা ঘোষণা করেন।',
    },
    significance: {
      en: 'Widely called the charter of Bengali freedom; rallies broad support among students, workers, and middle classes.',
      bn: 'বাঙালির মুক্তির সনদ হিসেবে খ্যাত এই কর্মসূচি ছাত্র, শ্রমিক ও সাধারণ মানুষের মধ্যে বিপুল সাড়া জাগায়।',
    },
    sourceName: { en: 'Banglapedia — Six-Point Programme', bn: 'বাংলাপিডিয়া — ছয় দফা' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Six-point_Programme',
    chapterIndex: 1,
  },
  {
    id: 'tl-1969',
    year: '1969',
    date: { en: 'Jan – Mar 1969', bn: 'জানু – মার্চ ১৯৬৯' },
    era: 'awakening',
    title: { en: 'The Mass Uprising (Gono Obbhutthan)', bn: 'ঊনসত্তরের গণঅভ্যুত্থান' },
    summary: {
      en: 'Student-led protests on the 11-point charter sweep East Pakistan; the Agartala Conspiracy Case is withdrawn and President Ayub Khan steps down.',
      bn: 'ছাত্রদের ১১ দফা আন্দোলনে উত্তাল হয় পূর্ব বাংলা; আগরতলা ষড়যন্ত্র মামলা প্রত্যাহার ও আইয়ুব খানের পতন ঘটে।',
    },
    significance: {
      en: 'Forces the military regime to promise Pakistan’s first nationwide general election based on adult franchise.',
      bn: 'সামরিক শাসকগোষ্ঠী প্রথমবারের মতো সর্বজনীন ভোটাধিকারের ভিত্তিতে সাধারণ নির্বাচন দিতে বাধ্য হয়।',
    },
    sourceName: { en: 'Banglapedia — Mass Upsurge, 1969', bn: 'বাংলাপিডিয়া — গণঅভ্যুত্থান ১৯৬৯' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Mass_Upsurge,_1969',
    chapterIndex: 1,
  },
  {
    id: 'tl-1970',
    year: '1970',
    date: { en: '7 December 1970', bn: '৭ ডিসেম্বর ১৯৭০' },
    era: 'awakening',
    title: { en: 'General Election Mandate', bn: 'সত্তরের সাধারণ নির্বাচনে গণরায়' },
    summary: {
      en: 'Weeks after the catastrophic Bhola cyclone, the Awami League wins 167 of 169 East Pakistan seats (160 general + 7 women) in the 313-seat National Assembly.',
      bn: 'ভয়াবহ ভোলা ঘূর্ণিঝড়ের পরপরই অনুষ্ঠিত নির্বাচনে আওয়ামী লীগ জাতীয় পরিষদে পূর্ব পাকিস্তানের ১৬৯টির মধ্যে ১৬৭টি আসন লাভ করে।',
    },
    significance: {
      en: 'Grants an unambiguous parliamentary majority—whose subsequent suspension triggers the final march toward independence.',
      bn: 'নিরঙ্কুশ সংখ্যাগরিষ্ঠতা অর্জনের পরও ক্ষমতা হস্তান্তর না করায় স্বাধীনতার আন্দোলন চূড়ান্ত পর্যায়ে পৌঁছায়।',
    },
    sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    chapterIndex: 1,
    highlight: true,
  },
  {
    id: 'tl-1971-mar7',
    year: '1971',
    date: { en: '7 March 1971', bn: '৭ মার্চ ১৯৭১' },
    era: 'struggle',
    title: { en: 'Historic 7 March Address', bn: 'ঐতিহাসিক ৭ই মার্চের ভাষণ' },
    summary: {
      en: 'Sheikh Mujibur Rahman addresses over one million citizens at Ramna Race Course, outlining non-cooperation and readiness for independence.',
      bn: 'রমনা রেসকোর্সে দশ লক্ষাধিক মানুষের সামনে বঙ্গবন্ধু অসহযোগ আন্দোলন ও স্বাধীনতার সংগ্রামের দিকনির্দেশনা দেন।',
    },
    significance: {
      en: 'Inscribed in UNESCO’s Memory of the World Register on 30 October 2017.',
      bn: '৩০ অক্টোবর ২০১৭ ইউনেস্কোর বিশ্ব প্রামাণ্য ঐতিহ্যের তালিকায় অন্তর্ভুক্ত হয়।',
    },
    sourceName: { en: 'UNESCO Memory of the World', bn: 'ইউনেস্কো' },
    sourceUrl: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
    chapterIndex: 2,
    highlight: true,
  },
  {
    id: 'tl-1971-mar25',
    year: '1971',
    date: { en: '25–26 March 1971', bn: '২৫–২৬ মার্চ ১৯৭১' },
    era: 'struggle',
    title: { en: 'Operation Searchlight & Declaration of Independence', bn: 'অপারেশন সার্চলাইট ও স্বাধীনতার ঘোষণা' },
    summary: {
      en: 'The Pakistan Army launches its nocturnal crackdown on Dhaka on 25 March. Independence is declared in the early hours of 26 March 1971.',
      bn: '২৫শে মার্চ রাতে ঢাকায় সামরিক গণহত্যা শুরু হলে ২৬শে মার্চের প্রথম প্রহরে বাংলাদেশের স্বাধীনতা ঘোষিত হয়।',
    },
    significance: {
      en: 'Marks the start of the nine-month War of Liberation; 26 March is celebrated as Independence Day of Bangladesh.',
      bn: 'শুরু হয় নয় মাসের মুক্তিযুদ্ধ; ২৬শে মার্চ বাংলাদেশের মহান স্বাধীনতা দিবস।',
    },
    sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    chapterIndex: 2,
    highlight: true,
  },
  {
    id: 'tl-1971-apr17',
    year: '1971',
    date: { en: '10 & 17 April 1971', bn: '১০ ও ১৭ এপ্রিল ১৯৭১' },
    era: 'struggle',
    title: { en: 'Mujibnagar Provisional Government', bn: 'মুজিবনগর সরকারের গঠন ও শপথ' },
    summary: {
      en: 'Elected representatives proclaim independence on 10 April and swear in the wartime government at Baidyanathtala (Mujibnagar), Meherpur on 17 April.',
      bn: '১০ এপ্রিল স্বাধীনতার ঘোষণাপত্র জারি ও ১৭ এপ্রিল মেহেরপুরের বৈদ্যনাথতলায় প্রবাসী সরকার শপথ গ্রহণ করে।',
    },
    significance: {
      en: 'Provides constitutional legitimacy, military command under Col. M.A.G. Osmani, and international diplomatic representation.',
      bn: 'মুক্তিযুদ্ধকে সাংবিধানিক ভিত্তি, কর্নেল ওসমানীর নেতৃত্বে সামরিক কাঠামো ও আন্তর্জাতিক কূটনৈতিক গতি দান করে।',
    },
    sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    chapterIndex: 2,
  },
  {
    id: 'tl-1971-jul',
    year: '1971',
    date: { en: '10–17 July 1971', bn: '১০–১৭ জুলাই ১৯৭১' },
    era: 'struggle',
    title: { en: 'Organization of 11 Liberation Sectors', bn: '১১টি রণাঙ্গন সেক্টর গঠন' },
    summary: {
      en: 'The Sector Commanders’ Conference formalizes Bangladesh into 11 coordinated operational sectors, including Sector 10 naval commandos.',
      bn: 'সেক্টর কমান্ডারদের সম্মেলনে নৌ-কমান্ডোদের ১০ নম্বর সেক্টরসহ সমগ্র বাংলাদেশকে ১১টি রণাঙ্গন সেক্টরে বিন্যস্ত করা হয়।',
    },
    significance: {
      en: 'Launches coordinated nationwide guerrilla warfare and the famed Operation Jackpot naval strikes in August 1971.',
      bn: 'সমন্বিত গেরিলা যুদ্ধ ও আগস্ট ১৯৭১-এর ‘অপারেশন জ্যাকপট’ নৌ-অভিযানের পথ প্রশস্ত করে।',
    },
    sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    chapterIndex: 2,
  },
  {
    id: 'tl-1971-dec14',
    year: '1971',
    date: { en: '14 December 1971', bn: '১৪ ডিসেম্বর ১৯৭১' },
    era: 'struggle',
    title: { en: 'Martyred Intellectuals Day', bn: 'শহীদ বুদ্ধিজীবী দিবস' },
    summary: {
      en: 'Two days before surrender, Pakistani forces and local Al-Badr auxiliaries abduct and murder prominent teachers, doctors, journalists, and artists.',
      bn: 'আত্মসমর্পণের দুই দিন আগে পাকিস্তানি বাহিনী ও আল-বদর সহযোগীরা দেশবরেণ্য শিক্ষক, চিকিৎসক, সাংবাদিক ও শিল্পীদের হত্যা করে।',
    },
    significance: {
      en: 'Honored across Bangladesh every 14 December in solemn tribute at Rayerbazar and Mirpur.',
      bn: 'প্রতিবছর ১৪ই ডিসেম্বর রায়েরবাজার ও মিরপুরে গভীর শ্রদ্ধায় শহীদ বুদ্ধিজীবীদের স্মরণ করা হয়।',
    },
    sourceName: { en: 'Liberation War Museum / Wikipedia', bn: 'মুক্তিযুদ্ধ জাদুঘর' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
    chapterIndex: 3,
    highlight: true,
  },
  {
    id: 'tl-1971-dec16',
    year: '1971',
    date: { en: '16 December 1971', bn: '১৬ ডিসেম্বর ১৯৭১' },
    era: 'victory',
    title: { en: 'Victory Day — Instrument of Surrender', bn: 'মহান বিজয় দিবস — আত্মসমর্পণ' },
    summary: {
      en: 'At Ramna Race Course in Dhaka (16:31 IST / 17:01 Dhaka time), Pakistan Eastern Command surrenders unconditionally with ~93,000 personnel.',
      bn: 'ঢাকার রমনা রেসকোর্সে (ঢাকা সময় বিকাল ৫:০১ / ভারতীয় সময় ৪:৩১) প্রায় ৯৩,০০০ সদস্যসহ পাকিস্তানি বাহিনী নিঃশর্ত আত্মসমর্পণ করে।',
    },
    significance: {
      en: 'Marks the triumph of Bangladesh’s Liberation War and the birth of an independent, sovereign nation.',
      bn: 'মুক্তিযুদ্ধের চূড়ান্ত বিজয় এবং স্বাধীন সার্বভৌম বাংলাদেশের অভ্যুদয় নিশ্চিত হয়।',
    },
    sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
    sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
    chapterIndex: 4,
    highlight: true,
  },
  {
    id: 'tl-1982',
    year: '1982',
    date: { en: '16 December 1982', bn: '১৬ ডিসেম্বর ১৯৮২' },
    era: 'legacy',
    title: { en: 'National Martyrs’ Memorial Inaugurated', bn: 'জাতীয় স্মৃতিসৌধ উদ্বোধন' },
    summary: {
      en: 'Jatiyo Smriti Soudho at Savar, designed by Syed Mainul Hossain, is officially inaugurated on Victory Day to honor all martyrs of 1971.',
      bn: 'সৈয়দ মাইনুল হোসেনের নকশায় সাভারে নির্মিত জাতীয় স্মৃতিসৌধ বিজয় দিবসে আনুষ্ঠানিকভাবে উদ্বোধন করা হয়।',
    },
    significance: {
      en: 'Stands as Bangladesh’s enduring architectural tribute to sacrifice, alongside the Liberation War Museum founded in 1996.',
      bn: '১৯৯৬ সালে প্রতিষ্ঠিত মুক্তিযুদ্ধ জাদুঘরের পাশাপাশি এটি জাতির চিরন্তন শ্রদ্ধার প্রতীক।',
    },
    sourceName: { en: 'Banglapedia — Liberation War Museum', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ জাদুঘর' },
    sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
    chapterIndex: 5,
  },
];
