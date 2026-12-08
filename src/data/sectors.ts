import type { BilingualText } from '../i18n/types';

export interface SectorInfo {
  id: number;
  code: string;
  codeBn: string;
  name: BilingualText;
  area: BilingualText;
  hq: BilingualText;
  commanders: BilingualText;
  note: BilingualText;
  cx: number; // coordinates on 420x520 stylized Bangladesh SVG map
  cy: number;
  r: number;
}

export const WAR_SECTORS: SectorInfo[] = [
  {
    id: 1,
    code: 'S-01',
    codeBn: 'সেক্টর ০১',
    name: { en: 'Sector 1 — Chattogram & Hill Tracts', bn: 'সেক্টর ১ — চট্টগ্রাম ও পার্বত্য চট্টগ্রাম' },
    area: {
      en: 'Chattogram, Chattogram Hill Tracts, and eastern Noakhali up to the Muhuri River.',
      bn: 'চট্টগ্রাম, পার্বত্য চট্টগ্রাম এবং মুহুরী নদী পর্যন্ত নোয়াখালীর পূর্বাংশ।',
    },
    hq: { en: 'Harina', bn: 'হরিণা' },
    commanders: {
      en: 'Major Ziaur Rahman (Apr–Jun); Major Rafiqul Islam (Jun–Dec)',
      bn: 'মেজর জিয়াউর রহমান (এপ্রিল–জুন); মেজর রফিকুল ইসলাম (জুন–ডিসেম্বর)',
    },
    note: {
      en: 'Guarded the strategic port approaches and key southeastern river crossings.',
      bn: 'কৌশলগত চট্টগ্রাম বন্দর ও দক্ষিণ-পূর্বাঞ্চলের গুরুত্বপূর্ণ নদীপথে তীব্র প্রতিরোধ গড়ে তোলে।',
    },
    cx: 325,
    cy: 390,
    r: 22,
  },
  {
    id: 2,
    code: 'S-02',
    codeBn: 'সেক্টর ০২',
    name: { en: 'Sector 2 — Dhaka & Cumilla', bn: 'সেক্টর ২ — ঢাকা ও কুমিল্লা' },
    area: {
      en: 'Dhaka, Cumilla, Faridpur, and part of Noakhali district.',
      bn: 'ঢাকা, কুমিল্লা, ফরিদপুর এবং নোয়াখালী জেলার অংশবিশেষ।',
    },
    hq: { en: 'Melaghar', bn: 'মেলাঘর' },
    commanders: {
      en: 'Major Khaled Mosharraf (Apr–Sep); Major A.T.M. Haider (Sep–Dec)',
      bn: 'মেজর খালেদ মোশাররফ (এপ্রিল–সেপ্টেম্বর); মেজর এ. টি. এম. হায়দার (সেপ্টেম্বর–ডিসেম্বর)',
    },
    note: {
      en: 'Included the urban Crack Platoon guerrillas operating daring missions inside occupied Dhaka.',
      bn: 'অবরুদ্ধ ঢাকার ভেতরে সাহসী গেরিলা অভিযান পরিচালনাকারী ‘ক্র্যাক প্লাটুন’ এই সেক্টরের অধীন ছিল।',
    },
    cx: 245,
    cy: 295,
    r: 24,
  },
  {
    id: 3,
    code: 'S-03',
    codeBn: 'সেক্টর ০৩',
    name: { en: 'Sector 3 — Habiganj & Kishoreganj', bn: 'সেক্টর ৩ — হবিগঞ্জ ও কিশোরগঞ্জ' },
    area: {
      en: 'Habiganj, Kishoreganj, Brahmanbaria, and parts of Gazipur & Narsingdi.',
      bn: 'হবিগঞ্জ, কিশোরগঞ্জ, ব্রাহ্মণবাড়িয়া এবং গাজীপুর ও নরসিংদীর অংশবিশেষ।',
    },
    hq: { en: 'Hezamara', bn: 'হেজামারা' },
    commanders: {
      en: 'Major K.M. Shafiullah (Apr–Sep); Major A.N.M. Nuruzzaman (Sep–Dec)',
      bn: 'মেজর কে. এম. শফিউল্লাহ (এপ্রিল–সেপ্টেম্বর); মেজর এ. এন. এম. নুরুজ্জামান (সেপ্টেম্বর–ডিসেম্বর)',
    },
    note: {
      en: 'Disrupted major railway links connecting Dhaka, Chattogram, and Sylhet.',
      bn: 'ঢাকা, চট্টগ্রাম ও সিলেটের মধ্যকার প্রধান রেল ও সড়ক যোগাযোগ বিচ্ছিন্ন করতে গুরুত্বপূর্ণ ভূমিকা রাখে।',
    },
    cx: 278,
    cy: 228,
    r: 20,
  },
  {
    id: 4,
    code: 'S-04',
    codeBn: 'সেক্টর ০৪',
    name: { en: 'Sector 4 — Eastern Sylhet', bn: 'সেক্টর ৪ — পূর্ব সিলেট' },
    area: {
      en: 'Eastern part of Sylhet district including Moulvibazar and Karimganj border belt.',
      bn: 'মৌলভীবাজারসহ বৃহত্তর সিলেট জেলার পূর্বাঞ্চল ও সীমান্ত এলাকা।',
    },
    hq: { en: 'Masimpur', bn: 'মাসিমপুর' },
    commanders: {
      en: 'Major Chitta Ranjan Dutta (C.R. Dutta)',
      bn: 'মেজর চিত্তরঞ্জন দত্ত (সি. আর. দত্ত)',
    },
    note: {
      en: 'Operated across tea gardens, hills, and monsoon haors of eastern Sylhet.',
      bn: 'চা-বাগান, টিলা ও হাওরবেষ্টিত পূর্ব সিলেটে দীর্ঘস্থায়ী প্রতিরোধ যুদ্ধ পরিচালনা করে।',
    },
    cx: 332,
    cy: 192,
    r: 19,
  },
  {
    id: 5,
    code: 'S-05',
    codeBn: 'সেক্টর ০৫',
    name: { en: 'Sector 5 — Northern Sylhet', bn: 'সেক্টর ৫ — উত্তর সিলেট' },
    area: {
      en: 'Northern and western Sylhet including Sunamganj up to the Sylhet–Dauki highway.',
      bn: 'সুনামগঞ্জসহ বৃহত্তর সিলেটের উত্তর ও পশ্চিমাঞ্চল।',
    },
    hq: { en: 'Banshtala', bn: 'বাঁশতলা' },
    commanders: {
      en: 'Major Mir Shawkat Ali',
      bn: 'মেজর মীর শওকত আলী',
    },
    note: {
      en: 'Conducted extensive monsoon river and haor operations toward Sylhet town.',
      bn: 'সুনামগঞ্জ ও সুরমা অববাহিকার হাওর অঞ্চলে সফল গেরিলা ও সম্মুখ অভিযান চালায়।',
    },
    cx: 286,
    cy: 152,
    r: 18,
  },
  {
    id: 6,
    code: 'S-06',
    codeBn: 'সেক্টর ০৬',
    name: { en: 'Sector 6 — Rangpur & Dinajpur North', bn: 'সেক্টর ৬ — রংপুর ও উত্তর দিনাজপুর' },
    area: {
      en: 'Rangpur district and northern Thakurgaon subdivision of Dinajpur.',
      bn: 'রংপুর জেলা এবং দিনাজপুরের ঠাকুরগাঁও মহকুমা।',
    },
    hq: { en: 'Burimari (Patgram)', bn: 'বুড়িমারী (পাটগ্রাম)' },
    commanders: {
      en: 'Wing Commander M.K. Bashar',
      bn: 'উইং কমান্ডার এম. কে. বাশার',
    },
    note: {
      en: 'Maintained its sector headquarters inside liberated Bangladeshi territory at Burimari.',
      bn: 'দেশের অভ্যন্তরে মুক্তাঞ্চল বুড়িমারীতে সদর দপ্তর স্থাপনকারী ব্যতিক্রমী সেক্টর।',
    },
    cx: 122,
    cy: 95,
    r: 22,
  },
  {
    id: 7,
    code: 'S-07',
    codeBn: 'সেক্টর ০৭',
    name: { en: 'Sector 7 — Rajshahi, Pabna & Bogura', bn: 'সেক্টর ৭ — রাজশাহী, পাবনা ও বগুড়া' },
    area: {
      en: 'Southern Dinajpur, Rajshahi, Pabna, and Bogura districts.',
      bn: 'দিনাজপুরের দক্ষিণাংশ, রাজশাহী, পাবনা ও বগুড়া জেলা।',
    },
    hq: { en: 'Tarangapur', bn: 'তরঙ্গপুর' },
    commanders: {
      en: 'Major Nazmul Huq (died in accident Sep 1971); Major Qazi Nuruzzaman',
      bn: 'মেজর নাজমুল হক (সেপ্টেম্বর ১৯৭১-এ নিহত); মেজর কাজী নুরুজ্জামান',
    },
    note: {
      en: 'Fought intense border and Padma-basin engagements across northern Bengal.',
      bn: 'উত্তরবঙ্গ ও পদ্মা অববাহিকায় ধারাবাহিক সম্মুখযুদ্ধ ও গেরিলা অভিযান পরিচালনা করে।',
    },
    cx: 112,
    cy: 196,
    r: 23,
  },
  {
    id: 8,
    code: 'S-08',
    codeBn: 'সেক্টর ০৮',
    name: { en: 'Sector 8 — Kushtia, Jashore & Khulna', bn: 'সেক্টর ৮ — কুষ্টিয়া, যশোর ও খুলনা' },
    area: {
      en: 'Kushtia, Jashore, parts of Khulna, Satkhira, and Faridpur west of Madhumati.',
      bn: 'কুষ্টিয়া, যশোর, খুলনার অংশবিশেষ এবং মধুমতী নদীর পশ্চিমাঞ্চল।',
    },
    hq: { en: 'Benapole / Kalyani', bn: 'বেনাপোল / কল্যাণী' },
    commanders: {
      en: 'Major Abu Osman Chowdhury (Apr–Aug); Major M.A. Manzoor (Aug–Dec)',
      bn: 'মেজর আবু ওসমান চৌধুরী (এপ্রিল–আগস্ট); মেজর এম. এ. মঞ্জুর (আগস্ট–ডিসেম্বর)',
    },
    note: {
      en: 'Encompassed Mujibnagar where the Provisional Government took oath; Jashore became the first liberated district town on 6 December.',
      bn: 'মুজিবনগর ছিল এই সেক্টরের অন্তর্ভুক্ত; ৬ই ডিসেম্বর যশোর প্রথম শত্রুমুক্ত জেলা শহর হয়।',
    },
    cx: 115,
    cy: 298,
    r: 22,
  },
  {
    id: 9,
    code: 'S-09',
    codeBn: 'সেক্টর ০৯',
    name: { en: 'Sector 9 — Barishal & Sundarbans', bn: 'সেক্টর ৯ — বরিশাল ও সুন্দরবন' },
    area: {
      en: 'Barishal, Patuakhali, and southern parts of Khulna & Faridpur including the Sundarbans.',
      bn: 'বরিশাল, পটুয়াখালী এবং সুন্দরবনসহ খুলনা ও ফরিদপুরের দক্ষিণাংশ।',
    },
    hq: { en: 'Hasnabad / Taki', bn: 'হাসনাবাদ / টাকি' },
    commanders: {
      en: 'Major M.A. Jalil (Apr–Dec); Major Joynal Abedin',
      bn: 'মেজর এম. এ. জলিল (এপ্রিল–ডিসেম্বর); মেজর জয়নাল আবেদীন',
    },
    note: {
      en: 'Navigated dense mangrove creeks and coastal estuaries along the Bay of Bengal.',
      bn: 'সুন্দরবনের ঘন খাঁড়ি ও উপকূলীয় নদীপথে সফল নৌ ও গেরিলা প্রতিরোধ গড়ে তোলে।',
    },
    cx: 174,
    cy: 382,
    r: 21,
  },
  {
    id: 10,
    code: 'S-10',
    codeBn: 'সেক্টর ১০',
    name: { en: 'Sector 10 — Naval Commandos (All Waterways)', bn: 'সেক্টর ১০ — নৌ-কমান্ডো (সকল নৌপথ)' },
    area: {
      en: 'No fixed land boundary; operated across Chattogram, Mongla, Chandpur, Narayanganj, and coastal ports.',
      bn: 'নির্দিষ্ট স্থলসীমা ছিল না; চট্টগ্রাম, মংলা, চাঁদপুর, নারায়ণগঞ্জসহ দেশের সকল নৌবন্দর ও নদীপথে অভিযান চালায়।',
    },
    hq: { en: 'Direct Bangladesh Forces HQ Command', bn: 'সরাসরি প্রধান সেনাপতির অধীন' },
    commanders: {
      en: 'Operated directly under C-in-C HQ with Bengali naval commando leaders',
      bn: 'সর্বাধিনায়কের সরাসরি তত্ত্বাবধানে বাঙালি নৌ-কমান্ডো দলনেতারা অভিযান পরিচালনা করেন',
    },
    note: {
      en: 'Executed Operation Jackpot on 15 August 1971—sinking or damaging dozens of enemy vessels across ports simultaneously.',
      bn: '১৯৭১ সালের ১৫ আগস্ট ‘অপারেশন জ্যাকপট’ চালিয়ে একযোগে বিভিন্ন বন্দরে শত্রুপক্ষের বহু জাহাজ ধ্বংস করে।',
    },
    cx: 242,
    cy: 438,
    r: 18,
  },
  {
    id: 11,
    code: 'S-11',
    codeBn: 'সেক্টর ১১',
    name: { en: 'Sector 11 — Mymensingh & Tangail', bn: 'সেক্টর ১১ — ময়মনসিংহ ও টাঙ্গাইল' },
    area: {
      en: 'Mymensingh (except Kishoreganj), Jamalpur, Sherpur, and Tangail districts.',
      bn: 'কিশোরগঞ্জ ব্যতীত বৃহত্তর ময়মনসিংহ, জামালপুর, শেরপুর ও টাঙ্গাইল।',
    },
    hq: { en: 'Mahendraganj', bn: 'মহেন্দ্রগঞ্জ' },
    commanders: {
      en: 'Major M. Abu Taher (Aug–Nov); Squadron Leader M. Hamidullah Khan (Nov–Dec)',
      bn: 'মেজর এম. আবু তাহের (আগস্ট–নভেম্বর); স্কোয়াড্রন লিডার এম. হামিদুল্লাহ খান (নভেম্বর–ডিসেম্বর)',
    },
    note: {
      en: 'Opened the historic northern advance toward Dhaka via Kamalpur, Jamalpur, and Tangail.',
      bn: 'কামালপুর, জামালপুর ও টাঙ্গাইল হয়ে ঢাকা অভিমুখে ঐতিহাসিক উত্তরাঞ্চলীয় অগ্রযাত্রার পথ উন্মুক্ত করে।',
    },
    cx: 205,
    cy: 178,
    r: 22,
  },
];
