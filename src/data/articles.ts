import type { BilingualText } from '../i18n/types';

export interface ArticleRef {
  title: BilingualText;
  url: string;
}

export interface ArticleItem {
  id: string;
  tag: BilingualText;
  readTime: BilingualText;
  date: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  heroImage: string;
  heroCredit: BilingualText;
  paragraphs: BilingualText[];
  keyTakeaways: BilingualText[];
  references: ArticleRef[];
}

export const ARTICLES: ArticleItem[] = [
  {
    id: 'art-ekushey-1952',
    tag: { en: 'Cultural History', bn: 'সাংস্কৃতিক ইতিহাস' },
    readTime: { en: '5 min read', bn: '৫ মিনিট পাঠ' },
    date: { en: '1948 – 1956', bn: '১৯৪৮ – ১৯৫৬' },
    title: {
      en: 'Ekushey 1952: How a Language Movement Shaped a Nation',
      bn: 'একুশে ১৯৫২: মাতৃভাষার আন্দোলন কীভাবে একটি জাতিকে গড়ে তুলল',
    },
    excerpt: {
      en: 'Tracing the peaceful demand for Bangla from 1948 protests to 21 February 1952, constitutional recognition in 1956, and UNESCO’s global observance.',
      bn: '১৯৪৮-এর প্রাথমিক প্রতিবাদ থেকে ২১ ফেব্রুয়ারি ১৯৫২, ১৯৫৬-এর সাংবিধানিক স্বীকৃতি এবং ইউনেস্কোর আন্তর্জাতিক মাতৃভাষা দিবস হয়ে ওঠার ইতিহাস।',
    },
    heroImage: '/images/archive/language-movement-1952.jpg',
    heroCredit: {
      en: '21 February 1952 Rally, Dhaka · Wikimedia Commons',
      bn: '২১ ফেব্রুয়ারি ১৯৫২ মিছিল, ঢাকা · উইকিমিডিয়া কমন্স',
    },
    paragraphs: [
      {
        en: 'When British India was partitioned in August 1947, the new state of Pakistan brought together two wings separated by roughly 1,600 kilometers of Indian territory. While central political, administrative, and military leadership concentrated in West Pakistan, East Bengal (later renamed East Pakistan) held the majority of the country’s population—roughly 56 percent of whom spoke Bengali according to the 1951 census.',
        bn: '১৯৪৭ সালের আগস্টে দেশভাগের পর পাকিস্তানের দুই অংশের মধ্যে ভৌগোলিক দূরত্ব ছিল প্রায় ১,৬০০ কিলোমিটার। রাজনৈতিক, প্রশাসনিক ও সামরিক ক্ষমতা পশ্চিম পাকিস্তানে কেন্দ্রীভূত থাকলেও সংখ্যাগরিষ্ঠ জনসংখ্যা ছিল পূর্ব বাংলায়—১৯৫১ সালের আদমশুমারি অনুযায়ী দেশের প্রায় ৫৬ শতাংশ মানুষের মাতৃভাষা ছিল বাংলা।',
      },
      {
        en: 'Tensions surfaced swiftly when early currency notes, stamps, and government examinations excluded Bengali script, and federal leaders proposed Urdu as the sole state language. Students, teachers, and civic groups in Dhaka argued that denying the majority’s mother tongue would disenfranchise millions from education, public employment, and cultural life.',
        bn: 'নতুন রাষ্ট্রের মুদ্রা, ডাকটিকিট ও সরকারি পরীক্ষা থেকে বাংলা বাদ পড়লে এবং কেবল উর্দুকে একমাত্র রাষ্ট্রভাষা করার ঘোষণা এলে তীব্র অসন্তোষ দেখা দেয়। ঢাকা বিশ্ববিদ্যালয়ের শিক্ষার্থী, শিক্ষক ও নাগরিক সমাজ স্পষ্টভাবে জানান যে সংখ্যাগরিষ্ঠের ভাষাকে উপেক্ষা করলে কোটি মানুষ শিক্ষা, কর্মসংস্থান ও সাংস্কৃতিক অধিকার থেকে বঞ্চিত হবে।',
      },
      {
        en: 'On 21 February 1952, defying a government ban on public gatherings (Section 144), University of Dhaka and Dhaka Medical College students marched peacefully. Police responded with tear gas and gunfire, killing Abul Barkat, Rafiq Uddin Ahmed, Abdul Jabbar, Abdus Salam, and (on 22 February) Shafiur Rahman, alongside other demonstrators. Overnight on 23 February, students built the first Shaheed Minar; though police demolished it on 26 February, mourning demonstrations spread across East Bengal.',
        bn: '১৯৫২ সালের ২১ ফেব্রুয়ারি সরকারি নিষেধাজ্ঞা (১৪৪ ধারা) উপেক্ষা করে ঢাকা বিশ্ববিদ্যালয় ও ঢাকা মেডিকেল কলেজের শিক্ষার্থীরা শান্তিপূর্ণ মিছিল বের করেন। পুলিশের কাঁদানে গ্যাস ও গুলিবর্ষণে শহীদ হন আবুল বরকত, রফিকউদ্দিন আহমদ, আবদুল জব্বার, আবদুস সালাম এবং পরদিন শফিউর রহমানসহ অনেকে। ২৩ ফেব্রুয়ারি রাতে শিক্ষার্থীরা প্রথম শহীদ মিনার নির্মাণ করেন; ২৬ ফেব্রুয়ারি পুলিশ তা ভেঙে ফেললেও শোক ও প্রতিবাদের ঢেউ ছড়িয়ে পড়ে সমগ্র বাংলায়।',
      },
      {
        en: 'Sustained civic pressure forced the Constituent Assembly to resolve in May 1954 to recognize Bengali, culminating in Article 214(1) of Pakistan’s 1956 Constitution designating both Urdu and Bengali as state languages. In November 1999, UNESCO proclaimed 21 February International Mother Language Day, honoring linguistic diversity worldwide.',
        bn: 'অবিরাম গণআন্দোলনের মুখে ১৯৫৪ সালের মে মাসে গণপরিষদ বাংলাকে স্বীকৃতির সিদ্ধান্ত নেয় এবং ১৯৫৬ সালের সংবিধানের ২১৪(১) অনুচ্ছেদে উর্দুর পাশাপাশি বাংলা রাষ্ট্রভাষার মর্যাদা পায়। ১৯৯৯ সালের নভেম্বরে ইউনেস্কো ২১ ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে ঘোষণা করে।',
      },
    ],
    keyTakeaways: [
      {
        en: '21 February 1952 transformed a linguistic demand into a secular, inclusive Bengali civic identity.',
        bn: '২১ ফেব্রুয়ারি ১৯৫২ ভাষার দাবিকে একটি অসাম্প্রদায়িক ও অন্তর্ভুক্তিমূলক বাঙালি নাগরিক চেতনায় রূপান্তরিত করে।',
      },
      {
        en: 'Bengali gained constitutional state-language status on 29 February 1956.',
        bn: '২৯ ফেব্রুয়ারি ১৯৫৬ বাংলা সাংবিধানিকভাবে রাষ্ট্রভাষার মর্যাদা লাভ করে।',
      },
      {
        en: 'Since 2000, UNESCO member states observe 21 February globally as International Mother Language Day.',
        bn: '২০০০ সাল থেকে বিশ্বজুড়ে ২১ ফেব্রুয়ারি আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে পালিত হয়ে আসছে।',
      },
    ],
    references: [
      {
        title: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
        url: 'https://en.banglapedia.org/index.php/Language_Movement',
      },
      {
        title: { en: 'Banglapedia — Shaheed Minar', bn: 'বাংলাপিডিয়া — শহীদ মিনার' },
        url: 'https://en.banglapedia.org/index.php/Shaheed_Minar',
      },
    ],
  },
  {
    id: 'art-march-7-address',
    tag: { en: 'Primary Document', bn: 'ঐতিহাসিক দলিল' },
    readTime: { en: '4 min read', bn: '৪ মিনিট পাঠ' },
    date: { en: '7 March 1971', bn: '৭ই মার্চ ১৯৭১' },
    title: {
      en: 'Nineteen Minutes at Ramna: Context of the 7 March Address',
      bn: 'রমনা ময়দানে উনিশ মিনিট: ৭ই মার্চের ভাষণের ঐতিহাসিক প্রেক্ষাপট',
    },
    excerpt: {
      en: 'Why an unscripted 19-minute speech delivered before over a million citizens in Dhaka became Bangladesh’s first UNESCO World Documentary Heritage entry.',
      bn: 'লিখিত পাণ্ডুলিপি ছাড়া ১৯ মিনিটের একটি ভাষণ কেন বাংলাদেশের প্রথম ইউনেস্কো বিশ্ব প্রামাণ্য ঐতিহ্য হিসেবে স্বীকৃত হলো।',
    },
    heroImage: '/images/archive/march-7-speech-1971.jpg',
    heroCredit: {
      en: 'Ramna Race Course, 7 March 1971 · PID / Liberation War Archive',
      bn: 'রমনা রেসকোর্স, ৭ মার্চ ১৯৭১ · পিআইডি আর্কাইভ',
    },
    paragraphs: [
      {
        en: 'In December 1970, the Awami League achieved an overwhelming democratic mandate, capturing 167 of 169 East Pakistan seats in the National Assembly of Pakistan. Yet on 1 March 1971, President General Yahya Khan abruptly postponed the inaugural assembly session scheduled for 3 March, sparking spontaneous mass protests across East Pakistan.',
        bn: '১৯৭০ সালের ডিসেম্বরের সাধারণ নির্বাচনে আওয়ামী লীগ পূর্ব পাকিস্তানের ১৬৯ আসনের মধ্যে ১৬৭টি জিতে নিরঙ্কুশ সংখ্যাগরিষ্ঠতা লাভ করে। কিন্তু ১লা মার্চ ১৯৭১ প্রেসিডেন্ট জেনারেল ইয়াহিয়া খান ৩রা মার্চের নির্ধারিত জাতীয় পরিষদ অধিবেশন অনির্দিষ্টকালের জন্য স্থগিত করলে সমগ্র পূর্ব বাংলায় স্বতঃস্ফূর্ত গণবিক্ষোভ ছড়িয়ে পড়ে।',
      },
      {
        en: 'Speaking extempore on the afternoon of 7 March 1971 at the Ramna Race Course (now Suhrawardy Udyan), Sheikh Mujibur Rahman balanced urgent caution with unmistakable resolve. Rather than giving the army an immediate pretext to strike unarmed crowds, he set four preconditions for joining the rescheduled assembly: lift martial law, return troops to barracks, investigate recent killings, and transfer power to elected representatives.',
        bn: '৭ই মার্চ ১৯৭১ বিকেলে রমনা রেসকোর্স ময়দানে (বর্তমান সোহরাওয়ার্দী উদ্যান) অলিখিত ভাষণে শেখ মুজিবুর রহমান দূরদর্শী সংযম ও দৃঢ় সংকল্পের অনন্য সমন্বয় ঘটান। তিনি অধিবেশনে যোগদানের চারটি পূর্বশর্ত দেন—সামরিক আইন প্রত্যাহার, সেনাবাহিনীকে ব্যারাকে ফেরানো, গণহত্যার তদন্ত এবং নির্বাচিত প্রতিনিধিদের হাতে ক্ষমতা হস্তান্তর।',
      },
      {
        en: 'He directed a sweeping civil non-cooperation movement—halting courts, government offices, and tax collection until power was handed over—and called on every home to turn into a fortress if fired upon, culminating in the declaration: “The struggle this time is a struggle for emancipation, the struggle this time is a struggle for independence.” On 30 October 2017, UNESCO inscribed the audio-visual recording in its Memory of the World International Register.',
        bn: 'তিনি আদালত, অফিস ও কর প্রদান বন্ধ রেখে সর্বাত্মক অসহযোগ আন্দোলনের নির্দেশ দেন এবং আক্রান্ত হলে প্রতিটি ঘরকে দুর্গ গড়ে তোলার আহ্বান জানিয়ে ঘোষণা করেন: “এবারের সংগ্রাম আমাদের মুক্তির সংগ্রাম, এবারের সংগ্রাম স্বাধীনতার সংগ্রাম।” ৩০ অক্টোবর ২০১৭ ইউনেস্কো এই ভাষণকে ‘মেমোরি অব দ্য ওয়ার্ল্ড’ আন্তর্জাতিক তালিকায় অন্তর্ভুক্ত করে।',
      },
    ],
    keyTakeaways: [
      {
        en: 'Delivered without a written script on 7 March 1971 (~2:45–3:07 PM local time) before over 1 million attendees.',
        bn: '৭ই মার্চ ১৯৭১ দশ লক্ষাধিক মানুষের সামনে কোনো লিখিত পাণ্ডুলিপি ছাড়াই ভাষণটি প্রদান করা হয়।',
      },
      {
        en: 'Preserved in audio and film by dedicated technicians despite military censorship attempts.',
        bn: 'সামরিক বিধিনিষেধ উপেক্ষা করে সাহসী কলাকুশলীরা ভাষণটির অডিও ও চলচ্চিত্র ধারণ ও সংরক্ষণ করেন।',
      },
      {
        en: 'Inscribed by UNESCO as World Documentary Heritage on 30 October 2017.',
        bn: '৩০ অক্টোবর ২০১৭ ইউনেস্কো বিশ্ব প্রামাণ্য ঐতিহ্য হিসেবে স্বীকৃতি দেয়।',
      },
    ],
    references: [
      {
        title: { en: 'UNESCO — Memory of the World Register (2017)', bn: 'ইউনেস্কো — মেমোরি অব দ্য ওয়ার্ল্ড (২০১৭)' },
        url: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
      },
      {
        title: { en: 'Banglapedia — Seventh March Address', bn: 'বাংলাপিডিয়া — সাতই মার্চের ভাষণ' },
        url: 'https://en.banglapedia.org/index.php/Seventh_March_Address',
      },
    ],
  },
  {
    id: 'art-eleven-sectors',
    tag: { en: 'Military History', bn: 'রণাঙ্গনের ইতিহাস' },
    readTime: { en: '6 min read', bn: '৬ মিনিট পাঠ' },
    date: { en: 'April – Nov 1971', bn: 'এপ্রিল – নভেম্বর ১৯৭১' },
    title: {
      en: 'Rivers of Resistance: How the 11 Sectors Organized a People’s War',
      bn: 'প্রতিরোধের নদীপথ: ১১টি সেক্টরে সংগঠিত জনযুদ্ধের কৌশল',
    },
    excerpt: {
      en: 'From the Mujibnagar oath on 17 April to the July Sector Commanders’ Conference and Operation Jackpot naval strikes.',
      bn: '১৭ এপ্রিল মুজিবনগরে শপথ থেকে জুলাইয়ের সেক্টর কমান্ডার সম্মেলন এবং নৌ-কমান্ডোদের অপারেশন জ্যাকপট।',
    },
    heroImage: '/images/archive/mukti-bahini-boats-1971.webp',
    heroCredit: {
      en: 'Mukti Bahini navigating inland waters, 1971 · Prothom Alo Archive',
      bn: 'নদীপথে মুক্তিবাহিনী, ১৯৭১ · প্রথম আলো আর্কাইভ',
    },
    paragraphs: [
      {
        en: 'Following the military crackdown of 25 March 1971 and the declaration of independence, scattered resistance by East Bengal Regiment soldiers, East Pakistan Rifles personnel, police officers at Rajarbagh, and citizen volunteers urgently required unified political and strategic coordination.',
        bn: '২৫শে মার্চের সামরিক আক্রমণ ও স্বাধীনতার ঘোষণার পর ইস্ট বেঙ্গল রেজিমেন্ট, ইপিআর, রাজারবাগ পুলিশ ও স্বেচ্ছাসেবী জনতার স্বতঃস্ফূর্ত প্রতিরোধকে ঐক্যবদ্ধ রাজনৈতিক ও সামরিক নেতৃত্বে আনা অপরিহার্য হয়ে ওঠে।',
      },
      {
        en: 'On 10 April 1971, elected members of the National and Provincial Assemblies issued the Proclamation of Independence and formed the Provisional Government of Bangladesh, taking oath publicly at Baidyanathtala (Mujibnagar) in Meherpur on 17 April under Acting President Syed Nazrul Islam and Prime Minister Tajuddin Ahmad. Colonel M.A.G. Osmani was appointed Commander-in-Chief.',
        bn: '১০ এপ্রিল ১৯৭১ নির্বাচিত জনপ্রতিনিধিরা স্বাধীনতার ঘোষণাপত্র জারি করে প্রবাসী সরকার গঠন করেন এবং ১৭ এপ্রিল মেহেরপুরের বৈদ্যনাথতলায় (মুজিবনগর) অস্থায়ী রাষ্ট্রপতি সৈয়দ নজরুল ইসলাম ও প্রধানমন্ত্রী তাজউদ্দীন আহমদের নেতৃত্বে প্রকাশ্যে শপথ নেন। কর্নেল এম. এ. জি. ওসমানীকে সর্বাধিনায়ক নিযুক্ত করা হয়।',
      },
      {
        en: 'During the Sector Commanders’ Conference held from 10 to 17 July 1971, Bangladesh was formally organized into 11 operational sectors divided into sub-sectors. Sectors 1 through 9 and Sector 11 covered distinct regional geographies, while Sector 10 comprised elite naval commandos without a fixed land border. On 15 August 1971, Sector 10 launched Operation Jackpot—crippling shipping in Chattogram, Mongla, Chandpur, and Narayanganj.',
        bn: '১৯৭১ সালের ১০ থেকে ১৭ জুলাই অনুষ্ঠিত সেক্টর কমান্ডারদের সম্মেলনে সমগ্র বাংলাদেশকে ১১টি রণাঙ্গন সেক্টর ও বিভিন্ন উপ-সেক্টরে বিভক্ত করা হয়। ১০ নম্বর সেক্টর ছিল নির্দিষ্ট স্থলসীমাহীন নৌ-কমান্ডো বাহিনী। ১৫ আগস্ট ১৯৭১ ‘অপারেশন জ্যাকপট’ পরিচালনার মাধ্যমে তারা চট্টগ্রাম, মংলা, চাঁদপুর ও নারায়ণগঞ্জে শত্রুপক্ষের বহু জাহাজ অচল করে দেয়।',
      },
    ],
    keyTakeaways: [
      {
        en: 'Three regular infantry brigades (Z, K, and S Forces) supplemented thousands of local guerrilla units.',
        bn: 'হাজারো গেরিলা দলের পাশাপাশি জেড, কে ও এস ফোর্স নামে তিনটি নিয়মিত ব্রিগেড যুদ্ধ পরিচালনা করে।',
      },
      {
        en: 'Monsoon geography gave nimble wooden boats a decisive advantage over heavy armored convoys.',
        bn: 'বর্ষার প্লাবিত নদী ও খাল-বিল ভারী সাঁজোয়া বাহিনীর বিরুদ্ধে গেরিলা নৌযোদ্ধাদের বড় সুবিধা এনে দেয়।',
      },
    ],
    references: [
      {
        title: { en: 'Banglapedia — War of Liberation, The', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
        url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
    ],
  },
  {
    id: 'art-humanitarian-1971',
    tag: { en: 'Humanitarian Record', bn: 'মানবিক ইতিহাস' },
    readTime: { en: '5 min read', bn: '৫ মিনিট পাঠ' },
    date: { en: '1971', bn: '১৯৭১' },
    title: {
      en: 'Ten Million on the Road: Humanitarian Solidarity in 1971',
      bn: 'পথে এক কোটি মানুষ: ১৯৭১-এর শরণার্থী সংকট ও বিশ্ব সংহতি',
    },
    excerpt: {
      en: 'Documenting the displacement of roughly ten million refugees, UNHCR’s first focal-point relief mission, and global public solidarity.',
      bn: 'প্রায় এক কোটি মানুষের দেশত্যাগ, ইউএনএইচসিআরের ঐতিহাসিক ত্রাণ সমন্বয় এবং বিশ্বজুড়ে সাধারণ মানুষের সহমর্মিতা।',
    },
    heroImage: '/images/archive/refugees-1971.jpg',
    heroCredit: {
      en: 'Displaced civilians in 1971 · Historical Refugee Relief Archive',
      bn: '১৯৭১-এর শরণার্থী পথচলা · ঐতিহাসিক আর্কাইভ',
    },
    paragraphs: [
      {
        en: 'As violence spread across towns and rural villages after March 1971, families fled on foot and by boat across eastern borders into India’s West Bengal, Tripura, Assam, Meghalaya, and Bihar. By late 1971, UNHCR recorded approximately ten million refugees sheltered across hundreds of temporary camps—one of the largest rapid cross-border displacements of the twentieth century.',
        bn: '১৯৭১ সালের মার্চের পর শহর ও গ্রামে সহিংসতা ছড়িয়ে পড়লে অগণিত পরিবার পায়ে হেঁটে ও নৌকায় ভারতের পশ্চিমবঙ্গ, ত্রিপুরা, আসাম, মেঘালয় ও বিহারে আশ্রয় নেয়। ইউএনএইচসিআরের নথি অনুযায়ী বছরের শেষ নাগাদ শরণার্থীর সংখ্যা পৌঁছায় প্রায় এক কোটিতে—যা বিংশ শতাব্দীর অন্যতম বৃহৎ শরণার্থী প্রবাহ।',
      },
      {
        en: 'For the first time in a humanitarian crisis, the United Nations designated UNHCR as the overall focal point coordinating international relief supplies alongside Indian authorities and voluntary organizations. Heavy monsoon rains brought cholera outbreaks, severe shelter shortages, and immense hardship—especially for children and the elderly.',
        bn: 'কোনো মানবিক বিপর্যয়ে প্রথমবারের মতো জাতিসংঘ ইউএনএইচসিআরকে আন্তর্জাতিক ত্রাণ কার্যক্রমের প্রধান সমন্বয়ক হিসেবে দায়িত্ব দেয়। প্রবল বর্ষা, আশ্রয়ের অভাব ও কলেরার প্রাদুর্ভাবে বিশেষ করে শিশু ও বয়স্করা চরম দুর্ভোগের শিকার হন।',
      },
      {
        en: 'Across the world, ordinary citizens, journalists, poets, doctors, and musicians spoke up. On 1 August 1971, Pandit Ravi Shankar and George Harrison hosted the Concert for Bangladesh at Madison Square Garden in New York to raise emergency UNICEF relief funds—demonstrating how art and journalism helped awaken global conscience.',
        bn: 'বিশ্বজুড়ে সাংবাদিক, কবি, চিকিৎসক, শিল্পী ও সাধারণ মানুষ বাংলাদেশের পাশে দাঁড়ান। ১লা আগস্ট ১৯৭১ নিউইয়র্কের ম্যাডিসন স্কয়ার গার্ডেনে পণ্ডিত রবিশঙ্কর ও জর্জ হ্যারিসন ইউনিসেফের ত্রাণ তহবিলের জন্য আয়োজন করেন ঐতিহাসিক ‘কনসার্ট ফর বাংলাদেশ’।',
      },
    ],
    keyTakeaways: [
      {
        en: 'UNHCR estimates ~10 million crossed into India while millions more were internally displaced.',
        bn: 'ইউএনএইচসিআরের তথ্যমতে প্রায় ১ কোটি মানুষ ভারতে আশ্রয় নেন এবং আরও বহু মানুষ অভ্যন্তরীণভাবে বাস্তুচ্যুত হন।',
      },
      {
        en: 'After 16 December 1971, the vast majority of refugees returned home within months to rebuild.',
        bn: '১৬ ডিসেম্বর ১৯৭১-এর বিজয়ের পর কয়েক মাসের মধ্যেই অধিকাংশ শরণার্থী স্বদেশে ফিরে পুনর্গঠনে যোগ দেন।',
      },
    ],
    references: [
      {
        title: { en: 'UNHCR — 1971 Refugee Relief Record', bn: 'ইউএনএইচসিআর — ১৯৭১ শরণার্থী প্রতিবেদন' },
        url: 'https://www.unhcr.org/news/stories/unhcr-honoured-bangladesh-helping-millions-1971-conflict',
      },
      {
        title: { en: 'Banglapedia — Liberation War Museum', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ জাদুঘর' },
        url: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
      },
    ],
  },
  {
    id: 'art-december-16',
    tag: { en: 'Victory Day', bn: 'মহান বিজয়' },
    readTime: { en: '5 min read', bn: '৫ মিনিট পাঠ' },
    date: { en: '16 December 1971', bn: '১৬ ডিসেম্বর ১৯৭১' },
    title: {
      en: 'Afternoon at Ramna: The Signing of 16 December 1971',
      bn: 'রমনার বিকেল: ১৬ ডিসেম্বর ১৯৭১ আত্মসমর্পণের প্রামাণ্য বিবরণ',
    },
    excerpt: {
      en: 'An hour-by-hour verified documentary account of the historic surrender ceremony in Dhaka that closed the Liberation War.',
      bn: 'ঢাকার রমনা রেসকোর্সে পাকিস্তানি বাহিনীর আত্মসমর্পণ ও স্বাধীন বাংলাদেশের চূড়ান্ত বিজয়ের প্রামাণ্য বিবরণ।',
    },
    heroImage: '/images/archive/surrender-1971.jpg',
    heroCredit: {
      en: 'Instrument of Surrender signing, Dhaka, 16 Dec 1971 · Wikimedia Commons',
      bn: 'আত্মসমর্পণ স্বাক্ষর, ঢাকা, ১৬ ডিসেম্বর ১৯৭১ · উইকিমিডিয়া কমন্স',
    },
    paragraphs: [
      {
        en: 'By mid-December 1971, allied columns of the Mukti Bahini and Indian Armed Forces had encircled Dhaka from north, east, and west. On the morning of 16 December, Major General J.F.R. Jacob flew into Dhaka carrying the draft Instrument of Surrender to negotiate final acceptance with Pakistan Eastern Command led by Lieutenant General A.A.K. Niazi.',
        bn: '১৯৭১ সালের ডিসেম্বরের মাঝামাঝি মুক্তিবাহিনী ও ভারতীয় মিত্রবাহিনীর যৌথ কমান্ড উত্তর, পূর্ব ও পশ্চিম দিক থেকে ঢাকাকে ঘিরে ফেলে। ১৬ ডিসেম্বর সকালে মেজর জেনারেল জে. এফ. আর. জ্যাকব আত্মসমর্পণের খসড়া দলিল নিয়ে ঢাকায় আসেন এবং লে. জে. এ. এ. কে. নিয়াজীর সঙ্গে চূড়ান্ত শর্ত নির্ধারণ করেন।',
      },
      {
        en: 'Later that afternoon, Lieutenant General Jagjit Singh Aurora—General Officer Commanding-in-Chief of the Indian and Bangladesh Forces in the Eastern Theatre—arrived in Dhaka accompanied by senior commanders and Group Captain A.K. Khandker representing the Bangladesh Forces. Vast joyous crowds flooded toward the Ramna Race Course.',
        bn: 'বিকেলে যৌথ বাহিনীর পূর্বাঞ্চলীয় অধিনায়ক লেফটেন্যান্ট জেনারেল জগজিৎ সিং অরোরা এবং বাংলাদেশ বাহিনীর প্রতিনিধি গ্রুপ ক্যাপ্টেন এ. কে. খন্দকারসহ জ্যেষ্ঠ কর্মকর্তারা ঢাকায় পৌঁছান। আনন্দে উদ্বেলিত হাজারো মানুষ ছুটে যান রমনা রেসকোর্স ময়দানে।',
      },
      {
        en: 'At a simple table set out on the winter lawn, at 16:31 IST (17:01 Dhaka time), Niazi and Aurora signed the Instrument of Surrender. Approximately 93,000 uniformed and civilian personnel surrendered with Geneva Convention protections pledged. Nine months after the dark night of 25 March, Bangladesh stood sovereign and free.',
        bn: 'শীতের বিকেলে ময়দানের ঘাসে রাখা সাধারণ একটি টেবিলে ভারতীয় সময় বিকেল ৪টা ৩১ মিনিটে (ঢাকা সময় ৫টা ০১ মিনিটে) নিয়াজী ও অরোরা আত্মসমর্পণ দলিলে স্বাক্ষর করেন। জেনেভা কনভেনশনের নিরাপত্তার নিশ্চয়তাসহ প্রায় ৯৩,০০০ সদস্য আত্মসমর্পণ করে। ২৫শে মার্চের অন্ধকারের নয় মাস পর বিশ্ব মানচিত্রে স্বাধীন ও সার্বভৌম রাষ্ট্র হিসেবে মাথা উঁচু করে দাঁড়ায় বাংলাদেশ।',
      },
    ],
    keyTakeaways: [
      {
        en: 'Signed at 16:31 IST / 17:01 Dhaka time on 16 December 1971 at Ramna Race Course (now Suhrawardy Udyan).',
        bn: '১৬ ডিসেম্বর ১৯৭১ ঢাকা সময় বিকাল ৫:০১ (ভারতীয় সময় ৪:৩১) রমনা রেসকোর্সে (বর্তমান সোহরাওয়ার্দী উদ্যান) স্বাক্ষরিত হয়।',
      },
      {
        en: 'Group Captain A.K. Khandker officially represented the Bangladesh Forces at the signing ceremony.',
        bn: 'অনুষ্ঠানে বাংলাদেশ বাহিনীর আনুষ্ঠানিক প্রতিনিধিত্ব করেন গ্রুপ ক্যাপ্টেন এ. কে. খন্দকার।',
      },
      {
        en: 'Recorded as the largest military surrender by personnel numbers (~93,000) since World War II.',
        bn: 'সদস্যসংখ্যার দিক থেকে (~৯৩,০০০) এটি দ্বিতীয় বিশ্বযুদ্ধের পর সবচেয়ে বড় সামরিক আত্মসমর্পণ।',
      },
    ],
    references: [
      {
        title: { en: 'Banglapedia — War of Liberation, The', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
        url: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
      {
        title: { en: 'Instrument of Surrender (1971) — Historical Record', bn: 'আত্মসমর্পণ দলিল (১৯৭১) — ঐতিহাসিক নথি' },
        url: 'https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender',
      },
    ],
  },
];
