import type { BilingualText } from '../i18n/types';

export type DirectoryCategory = 'all' | 'figures' | 'museums' | 'memorials' | 'locations' | 'archives';

export interface DirectoryEntry {
  id: string;
  category: Exclude<DirectoryCategory, 'all'>;
  name: BilingualText;
  role: BilingualText;
  periodOrYear: BilingualText;
  location: BilingualText;
  description: BilingualText;
  url?: string;
}

export const DIRECTORY_ENTRIES: DirectoryEntry[] = [
  // Historical Figures
  {
    id: 'dir-mujib',
    category: 'figures',
    name: { en: 'Bangabandhu Sheikh Mujibur Rahman', bn: 'বঙ্গবন্ধু শেখ মুজিবুর রহমান' },
    role: { en: 'Founding Leader & First President (Provisional Govt.)', bn: 'জাতির পিতা ও প্রবাসী সরকারের রাষ্ট্রপতি' },
    periodOrYear: { en: '1920 – 1975', bn: '১৯২০ – ১৯৭৫' },
    location: { en: 'Tungipara / Dhaka', bn: 'টুঙ্গিপাড়া / ঢাকা' },
    description: {
      en: 'Leader of the Awami League, author of the 1966 Six-Point demand, winner of the 1970 election mandate, and speaker of the historic 7 March 1971 address.',
      bn: 'আওয়ামী লীগের সভাপতি, ১৯৬৬-এর ছয় দফার প্রবক্তা, ১৯৭০-এর নির্বাচনে নিরঙ্কুশ বিজয়ী নেতা এবং ঐতিহাসিক ৭ই মার্চের ভাষণদাতা।',
    },
    url: 'https://en.banglapedia.org/index.php/Seventh_March_Address',
  },
  {
    id: 'dir-tajuddin',
    category: 'figures',
    name: { en: 'Tajuddin Ahmad', bn: 'তাজউদ্দীন আহমদ' },
    role: { en: 'First Prime Minister (Mujibnagar Government)', bn: 'প্রথম প্রধানমন্ত্রী (মুজিবনগর সরকার)' },
    periodOrYear: { en: '1925 – 1975', bn: '১৯২৫ – ১৯৭৫' },
    location: { en: 'Kapasia, Gazipur', bn: 'কাপাসিয়া, গাজীপুর' },
    description: {
      en: 'Principal wartime administrator who formed and led the Provisional Government of Bangladesh from April to December 1971, coordinating resistance and diplomacy.',
      bn: '১৯৭১ সালের এপ্রিল থেকে ডিসেম্বর পর্যন্ত মুক্তিযুদ্ধকালীন প্রবাসী সরকারের প্রধানমন্ত্রী হিসেবে রণাঙ্গন, প্রশাসন ও কূটনীতি সমন্বয় করেন।',
    },
    url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
  },
  {
    id: 'dir-syed-nazrul',
    category: 'figures',
    name: { en: 'Syed Nazrul Islam', bn: 'সৈয়দ নজরুল ইসলাম' },
    role: { en: 'Acting President (Mujibnagar Government)', bn: 'অস্থায়ী রাষ্ট্রপতি (মুজিবনগর সরকার)' },
    periodOrYear: { en: '1925 – 1975', bn: '১৯২৫ – ১৯৭৫' },
    location: { en: 'Kishoreganj', bn: 'কিশোরগঞ্জ' },
    description: {
      en: 'Vice President who served as Acting President of the Provisional Government throughout 1971 during Sheikh Mujibur Rahman’s imprisonment.',
      bn: 'বঙ্গবন্ধুর অনুপস্থিতিতে ১৯৭১ সালে প্রবাসী বাংলাদেশ সরকারের অস্থায়ী রাষ্ট্রপতি হিসেবে নেতৃত্ব প্রদান করেন।',
    },
    url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
  },
  {
    id: 'dir-osmani',
    category: 'figures',
    name: { en: 'General M.A.G. Osmani', bn: 'জেনারেল এম. এ. জি. ওসমানী' },
    role: { en: 'Commander-in-Chief, Bangladesh Forces (1971)', bn: 'সর্বাধিনায়ক, মুক্তিবাহিনী ও বাংলাদেশ বাহিনী (১৯৭১)' },
    periodOrYear: { en: '1918 – 1984', bn: '১৯১৮ – ১৯৮৪' },
    location: { en: 'Sylhet', bn: 'সিলেট' },
    description: {
      en: 'Appointed Commander-in-Chief in April 1971; oversaw the 11 operational sectors, three regular brigades, and transformation of citizen volunteers into the Mukti Bahini.',
      bn: '১৯৭১ সালের এপ্রিলে সর্বাধিনায়ক নিযুক্ত হন; ১১টি সেক্টর ও তিনটি নিয়মিত ব্রিগেডের মাধ্যমে মুক্তিযুদ্ধের সামরিক কৌশল পরিচালনা করেন।',
    },
    url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
  },
  {
    id: 'dir-khandker',
    category: 'figures',
    name: { en: 'Air Vice Marshal A.K. Khandker', bn: 'এয়ার ভাইস মার্শাল এ. কে. খন্দকার' },
    role: { en: 'Deputy Chief of Staff, Bangladesh Forces (1971)', bn: 'উপ-প্রধান সেনাপতি, বাংলাদেশ বাহিনী (১৯৭১)' },
    periodOrYear: { en: '1930 – 2025', bn: '১৯৩০ – ২০২৫' },
    location: { en: 'Pabna / Dhaka', bn: 'পাবনা / ঢাকা' },
    description: {
      en: 'Co-founder of the wartime Bangladesh Air Force (Kilo Flight) who formally represented Bangladesh Forces at the 16 December 1971 surrender ceremony in Dhaka.',
      bn: 'মুক্তিযুদ্ধকালীন বিমান বাহিনী (কিলো ফ্লাইট) গঠনে নেতৃত্ব দেন এবং ১৬ ডিসেম্বর ১৯৭১ আত্মসমর্পণ অনুষ্ঠানে বাংলাদেশ বাহিনীর প্রতিনিধিত্ব করেন।',
    },
    url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
  },
  {
    id: 'dir-taramon',
    category: 'figures',
    name: { en: 'Taramon Bibi & Capt. Dr. Sitara Begum', bn: 'তারামন বিবি ও ক্যাপ্টেন ডা. সিতারা বেগম' },
    role: { en: 'Bir Protik Gallantry Award Recipients', bn: 'বীর প্রতীক খেতাবপ্রাপ্ত নারী মুক্তিযোদ্ধা' },
    periodOrYear: { en: 'Sector 11 & Sector 2 (1971)', bn: 'সেক্টর ১১ ও সেক্টর ২ (১৯৭১)' },
    location: { en: 'Kurigram & Kishoreganj', bn: 'কুড়িগ্রাম ও কিশোরগঞ্জ' },
    description: {
      en: 'Honored with the Bir Protik award for extraordinary courage—Taramon Bibi as a guerrilla fighter and scout in Sector 11, and Dr. Sitara Begum commanding the Bangladesh Field Hospital in Sector 2.',
      bn: 'অসামান্য সাহসিকতার জন্য ‘বীর প্রতীক’ খেতাবপ্রাপ্ত দুই নারী মুক্তিযোদ্ধা—তারামন বিবি ১১ নম্বর সেক্টরে সম্মুখযোদ্ধা এবং ডা. সিতারা বেগম ২ নম্বর সেক্টরে বাংলাদেশ ফিল্ড হাসপাতালের অধিনায়ক হিসেবে দায়িত্ব পালন করেন।',
    },
    url: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
  },
  {
    id: 'dir-jahanara',
    category: 'figures',
    name: { en: 'Jahanara Imam', bn: 'জাহানারা ইমাম' },
    role: { en: 'Author of Ekattorer Dingulee & Civic Activist', bn: '‘একাত্তরের দিনগুলি’-র লেখক ও শহীদ জননী' },
    periodOrYear: { en: '1929 – 1994', bn: '১৯২৯ – ১৯৯৪' },
    location: { en: 'Dhaka', bn: 'ঢাকা' },
    description: {
      en: 'Educator and writer whose diary Ekattorer Dingulee (Of Blood and Fire) chronicles daily life in occupied Dhaka during 1971, honoring her martyred son Shafi Imam Rumi.',
      bn: 'শিক্ষাবিদ ও সাহিত্যিক, যাঁর কালজয়ী দিনলিপি ‘একাত্তরের দিনগুলি’ অবরুদ্ধ ঢাকায় ১৯৭১-এর জীবনসংগ্রাম ও তাঁর শহীদ পুত্র রুমীর আত্মত্যাগকে চিরস্মরণীয় করেছে।',
    },
    url: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
  },

  // Museums
  {
    id: 'dir-lwm',
    category: 'museums',
    name: { en: 'Liberation War Museum (Muktijuddho Jadughor)', bn: 'মুক্তিযুদ্ধ জাদুঘর' },
    role: { en: 'Citizens’ Historical Museum (10,000+ artifacts)', bn: 'নাগরিক উদ্যোগে প্রতিষ্ঠিত জাদুঘর (১০,০০০+ নিদর্শন)' },
    periodOrYear: { en: 'Founded 22 Mar 1996 · New campus Apr 2017', bn: 'প্রতিষ্ঠিত ২২ মার্চ ১৯৯৬ · নতুন ভবন এপ্রিল ২০১৭' },
    location: { en: 'Civic Centre, Plot F-11/A & B, Agargaon, Dhaka 1207', bn: 'সিভিক সেন্টার, প্লট এফ-১১/এ ও বি, আগারগাঁও, ঢাকা ১২০৭' },
    description: {
      en: 'Established by citizens and funded by public donations; member of the International Coalition of Sites of Conscience. Features extensive galleries from ancient Bengal through 1971 victory.',
      bn: 'নাগরিকদের উদ্যোগ ও অনুদানে প্রতিষ্ঠিত এবং ইন্টারন্যাশনাল কোয়ালিশন অব সাইটস অব কনসায়েন্স-এর সদস্য। প্রাচীন বাংলা থেকে ১৯৭১-এর বিজয় পর্যন্ত বিস্তৃত গ্যালারি সমৃদ্ধ।',
    },
    url: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
  },
  {
    id: 'dir-bnm',
    category: 'museums',
    name: { en: 'Bangladesh National Museum', bn: 'বাংলাদেশ জাতীয় জাদুঘর' },
    role: { en: 'National Heritage & History Museum', bn: 'জাতীয় ঐতিহ্য ও ইতিহাস জাদুঘর' },
    periodOrYear: { en: 'Established 1913 (Nationalized 1983)', bn: 'প্রতিষ্ঠিত ১৯১৩ (জাতীয়করণ ১৯৮৩)' },
    location: { en: 'Shahbagh, Dhaka 1000', bn: 'শাহবাগ, ঢাকা ১০০০' },
    description: {
      en: 'Houses dedicated galleries preserving the 1952 Language Movement, 1971 Liberation War documents, folk crafts, riverine culture, and classical Bengali art.',
      bn: '১৯৫২-এর ভাষা আন্দোলন ও ১৯৭১-এর মুক্তিযুদ্ধের নিদর্শনসহ বাংলার লোকশিল্প, নদীমাতৃক সংস্কৃতি ও প্রাচীন শিল্পকলার সমৃদ্ধ সংগ্রহশালা।',
    },
    url: 'https://en.banglapedia.org/index.php/Bangladesh_National_Museum',
  },
  {
    id: 'dir-ind-museum',
    category: 'museums',
    name: { en: 'Museum of Independence (Swadhinata Jadughor)', bn: 'স্বাধীনতা জাদুঘর' },
    role: { en: 'Underground Multimedia Museum', bn: 'ভূগর্ভস্থ মাল্টিমিডিয়া জাদুঘর' },
    periodOrYear: { en: 'Opened 25 March 2015', bn: 'উদ্বোধন ২৫ মার্চ ২০১৫' },
    location: { en: 'Suhrawardy Udyan, Dhaka', bn: 'সোহরাওয়ার্দী উদ্যান, ঢাকা' },
    description: {
      en: 'Located directly at the historic Ramna Race Course site beneath the Glass Independence Tower, displaying archival photographs, international press reports, and a replica surrender table.',
      bn: 'ঐতিহাসিক রমনা রেসকোর্স প্রাঙ্গণে স্বাধীনতা স্তম্ভের নিচে অবস্থিত এই জাদুঘরে রয়েছে ঐতিহাসিক আলোকচিত্র, আন্তর্জাতিক সংবাদপত্র ও আত্মসমর্পণের স্মারক।',
    },
    url: 'https://en.banglapedia.org/index.php/Suhrawardy_Udyan',
  },

  // Memorials
  {
    id: 'dir-savar',
    category: 'memorials',
    name: { en: 'National Martyrs’ Memorial (Jatiyo Smriti Soudho)', bn: 'জাতীয় স্মৃতিসৌধ, সাভার' },
    role: { en: 'National War Memorial · Architect: Syed Mainul Hossain', bn: 'জাতীয় স্মারক · স্থপতি: সৈয়দ মাইনুল হোসেন' },
    periodOrYear: { en: 'Inaugurated 16 December 1982', bn: 'উদ্বোধন ১৬ ডিসেম্বর ১৯৮২' },
    location: { en: 'Savar, 35 km NW of Dhaka', bn: 'সাভার, ঢাকা থেকে ৩৫ কিমি উত্তর-পশ্চিমে' },
    description: {
      en: 'Soaring 150-foot structure of seven folded triangular concrete planes representing seven milestone struggles (1952–1971), surrounded by mass graves and reflecting pools.',
      bn: '১৯৫২ থেকে ১৯৭১-এর সাতটি ঐতিহাসিক অধ্যায়ের প্রতীক সাতটি ত্রিভুজাকৃতি দেয়াল নিয়ে গঠিত ১৫০ ফুট উঁচু স্মৃতিসৌধ।',
    },
    url: 'https://en.banglapedia.org/index.php/National_Memorial',
  },
  {
    id: 'dir-shaheed-minar',
    category: 'memorials',
    name: { en: 'Central Shaheed Minar', bn: 'কেন্দ্রীয় শহীদ মিনার' },
    role: { en: 'Language Movement Memorial · Sculptor: Hamidur Rahman', bn: 'ভাষা শহীদ স্মারক · স্থপতি: হামিদুর রহমান' },
    periodOrYear: { en: 'First built 23 Feb 1952 · Rebuilt post-1971', bn: 'প্রথম নির্মাণ ২৩ ফেব্রুয়ারি ১৯৫২ · পুনর্নির্মাণ ১৯৭২-পরবর্তী' },
    location: { en: 'Near Dhaka Medical College, Dhaka', bn: 'ঢাকা মেডিকেল কলেজ সংলগ্ন, ঢাকা' },
    description: {
      en: 'National monument commemorating the martyrs of 21 February 1952; focal point of midnight floral tributes on International Mother Language Day.',
      bn: '১৯৫২ সালের ভাষা শহীদদের স্মরণে নির্মিত জাতীয় স্মৃতিস্তম্ভ—আন্তর্জাতিক মাতৃভাষা দিবসে শ্রদ্ধাঞ্জলির কেন্দ্রবিন্দু।',
    },
    url: 'https://en.banglapedia.org/index.php/Shaheed_Minar',
  },
  {
    id: 'dir-rayerbazar',
    category: 'memorials',
    name: { en: 'Martyred Intellectuals Memorial (Rayerbazar)', bn: 'শহীদ বুদ্ধিজীবী স্মৃতিসৌধ (রায়েরবাজার)' },
    role: { en: 'Architects: Farid U. Ahmed & Jami Al Shafi', bn: 'স্থপতি: ফরিদ উদ্দিন আহমেদ ও জামি আল শাফি' },
    periodOrYear: { en: 'Constructed 1996 – 1999', bn: 'নির্মাণকাল ১৯৯৬ – ১৯৯৯' },
    location: { en: 'Rayerbazar, Mohammadpur, Dhaka', bn: 'রায়েরবাজার, মোহাম্মদপুর, ঢাকা' },
    description: {
      en: 'Curved red-brick wall pierced by a stark square window and black granite column, honoring the educators, doctors, journalists, and artists killed in December 1971.',
      bn: '১৯৭১ সালের ডিসেম্বরে নিহত শহীদ বুদ্ধিজীবীদের স্মরণে নির্মিত বাঁকানো লাল ইটের দেয়াল ও কালো গ্রানাইট স্তম্ভসম্বলিত স্মৃতিসৌধ।',
    },
    url: 'https://en.wikipedia.org/wiki/Martyred_Intellectuals_Memorial',
  },

  // Historic Locations
  {
    id: 'dir-suhrawardy',
    category: 'locations',
    name: { en: 'Suhrawardy Udyan (Former Ramna Race Course)', bn: 'সোহরাওয়ার্দী উদ্যান (তৎকালীন রমনা রেসকোর্স)' },
    role: { en: 'Historic Civic Ground', bn: 'ঐতিহাসিক জনসভা ও বিজয় প্রাঙ্গণ' },
    periodOrYear: { en: '7 March & 16 December 1971', bn: '৭ই মার্চ ও ১৬ই ডিসেম্বর ১৯৭১' },
    location: { en: 'Ramna, Dhaka', bn: 'রমনা, ঢাকা' },
    description: {
      en: 'Witnessed both the historic 7 March 1971 speech before over a million citizens and the signing of the Instrument of Surrender on 16 December 1971.',
      bn: 'একই সঙ্গে ঐতিহাসিক ৭ই মার্চের ভাষণ এবং ১৬ই ডিসেম্বর ১৯৭১ আত্মসমর্পণ দলিল স্বাক্ষরের নীরব সাক্ষী এই ঐতিহাসিক ময়দান।',
    },
    url: 'https://en.banglapedia.org/index.php/Suhrawardy_Udyan',
  },
  {
    id: 'dir-mujibnagar-loc',
    category: 'locations',
    name: { en: 'Mujibnagar Memorial Complex', bn: 'মুজিবনগর স্মৃতিসৌধ কমপ্লেক্স' },
    role: { en: 'Site of First Provisional Government Oath', bn: 'প্রথম প্রবাসী সরকারের শপথস্থল' },
    periodOrYear: { en: '17 April 1971', bn: '১৭ এপ্রিল ১৯৭১' },
    location: { en: 'Baidyanathtala, Meherpur', bn: 'বৈদ্যনাথতলা, মেহেরপুর' },
    description: {
      en: 'Historic mango grove where the wartime cabinet took oath before local villagers and international press corps; now commemorated by a 23-pillar monument.',
      bn: 'ঐতিহাসিক আম্রকানন যেখানে ১৭ এপ্রিল ১৯৭১ প্রবাসী সরকার শপথ গ্রহণ করে; বর্তমানে ২৩টি স্তম্ভবিশিষ্ট স্মৃতিসৌধে স্মরণীয়।',
    },
    url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
  },

  // Archives
  {
    id: 'dir-nab',
    category: 'archives',
    name: { en: 'National Archives of Bangladesh', bn: 'বাংলাদেশ জাতীয় আর্কাইভস' },
    role: { en: 'Directorate of Archives & Libraries', bn: 'আরকাইভস ও গ্রন্থাগার অধিদপ্তর' },
    periodOrYear: { en: 'Established 1973', bn: 'প্রতিষ্ঠিত ১৯৭৩' },
    location: { en: 'Agargaon, Sher-e-Bangla Nagar, Dhaka', bn: 'আগারগাঁও, শেরেবাংলা নগর, ঢাকা' },
    description: {
      en: 'Official repository preserving government documents, historic newspapers, district records, and primary sources spanning colonial Bengal and independent Bangladesh.',
      bn: 'সরকারি নথি, পুরাতন সংবাদপত্র, জেলা রেকর্ড এবং বাংলার ইতিহাস ও স্বাধীন বাংলাদেশের প্রামাণ্য দলিল সংরক্ষণকারী রাষ্ট্রীয় প্রতিষ্ঠান।',
    },
    url: 'https://en.banglapedia.org/index.php/National_Archives_of_Bangladesh',
  },
  {
    id: 'dir-banglapedia',
    category: 'archives',
    name: { en: 'Banglapedia — National Encyclopedia of Bangladesh', bn: 'বাংলাপিডিয়া — বাংলাদেশের জাতীয় জ্ঞানকোষ' },
    role: { en: 'Asiatic Society of Bangladesh · Bilingual Reference', bn: 'বাংলাদেশ এশিয়াটিক সোসাইটি · দ্বিভাষিক জ্ঞানকোষ' },
    periodOrYear: { en: 'First published 2003 (Open Access)', bn: 'প্রথম প্রকাশ ২০০৩ (উন্মুক্ত প্রবেশাধিকার)' },
    location: { en: 'Nimtali, Dhaka (Online)', bn: 'নিমতলী, ঢাকা (অনলাইন)' },
    description: {
      en: 'Scholarly peer-reviewed bilingual encyclopedia offering verified historical entries on the Language Movement, Liberation War, sectors, institutions, and Bengal’s heritage.',
      bn: 'ভাষা আন্দোলন, মুক্তিযুদ্ধ, সেক্টর, প্রতিষ্ঠান ও বাংলার ঐতিহ্য বিষয়ক নির্ভরযোগ্য ও গবেষণালব্ধ দ্বিভাষিক জাতীয় জ্ঞানকোষ।',
    },
    url: 'https://en.banglapedia.org/',
  },
  {
    id: 'dir-film-archive',
    category: 'archives',
    name: { en: 'Bangladesh Film Archive', bn: 'বাংলাদেশ ফিল্ম আর্কাইভ' },
    role: { en: 'Audiovisual Heritage Repository', bn: 'চলচ্চিত্র ও অডিও-ভিজ্যুয়াল আর্কাইভ' },
    periodOrYear: { en: 'Established 1978', bn: 'প্রতিষ্ঠিত ১৯৭৮' },
    location: { en: 'Agargaon, Dhaka', bn: 'আগারগাঁও, ঢাকা' },
    description: {
      en: 'Co-custodian of documentary reels from 1971—including Stop Genocide directed by Zahir Raihan and recordings of the 7 March speech.',
      bn: 'জহির রায়হান পরিচালিত ‘স্টপ জেনোসাইড’ ও ৭ই মার্চের ভাষণের ঐতিহাসিক চলচ্চিত্র সংরক্ষণকারী জাতীয় প্রতিষ্ঠান।',
    },
    url: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
  },
];
