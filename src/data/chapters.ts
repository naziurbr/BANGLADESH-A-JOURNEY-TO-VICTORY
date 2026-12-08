import type { ChapterData } from '../i18n/types';

export const CHAPTERS: ChapterData[] = [
  {
    index: 0,
    id: 'the-land-we-love',
    number: '01',
    numberBn: '০১',
    period: { en: 'PRE-1971 · ROOTS', bn: '১৯৭১-পূর্ব · শিকড়' },
    location: { en: 'Bengal Delta · Padma, Meghna & Jamuna', bn: 'বাংলা ব-দ্বীপ · পদ্মা, মেঘনা ও যমুনা' },
    title: { en: 'THE LAND WE LOVE', bn: 'আমাদের প্রিয় বাংলাদেশ' },
    subtitle: {
      en: 'Rivers, Villages, Song, and the Mother Tongue',
      bn: 'নদী, গ্রাম, সুর ও মাতৃভাষার বন্ধন',
    },
    shortDesc: {
      en: 'Before war touched the horizon, Bengal breathed through emerald paddy fields, winding rivers, folk songs, and a shared linguistic heritage.',
      bn: 'যুদ্ধের কালো ছায়া নামার আগে এই বাংলা শ্বাস নিত সবুজ ধানের খেত, আঁকাবাঁকা নদী, লোকগান আর এক প্রাচীন ভাষিক ঐতিহ্যে।',
    },
    narrative: {
      en: 'Shaped by the confluence of the Ganges (Padma), Brahmaputra (Jamuna), and Meghna, East Bengal formed the heart of the world’s largest river delta. Its alluvial soil nurtured rice harvests, jute fields, wooden nouka boats, handloom muslin and jamdani traditions, and centuries of syncretic poetry, Baul philosophy, and music.',
      bn: 'পদ্মা, মেঘনা ও যমুনার মিলনধারায় গড়ে ওঠা পূর্ব বাংলা ছিল বিশ্বের বৃহত্তম ব-দ্বীপের হৃদয়। এর পলিমাটিতে ফুটেছে সোনালি ধান ও পাট, নদীর বুকে ভেসেছে পালতোলা নৌকা, আর যুগ যুগ ধরে বিকশিত হয়েছে জামদানি-মসলিন, বাউল দর্শন, কাব্য ও সুরের এক অসাম্প্রদায়িক ঐতিহ্য।',
    },
    secondaryNote: {
      en: 'Following the 1947 Partition of British India, East Bengal became the eastern wing of Pakistan—separated by roughly 1,600 kilometers of Indian territory from West Pakistan, yet home to the majority of the state’s population.',
      bn: '১৯৪৭ সালের দেশভাগের পর পূর্ব বাংলা পাকিস্তানের পূর্বাঞ্চল হিসেবে যুক্ত হয়—পশ্চিম পাকিস্তান থেকে প্রায় ১,৬০০ কিলোমিটার দূরে থেকেও রাষ্ট্রের সংখ্যাগরিষ্ঠ মানুষ বসবাস করতেন এই ভূখণ্ডে।',
    },
    sceneImage: '/images/scenes/ch01-land.jpg',
    sceneCredit: {
      en: 'Original Editorial Illustration · Riverine Bengal at Twilight',
      bn: 'মৌলিক শিল্পকর্ম · গোধূলির নদীমাতৃক বাংলা',
    },
    accentColor: '#006A4E',
    particleMood: 'fireflies',
    ambientLabel: {
      en: 'Twilight river current & serene tanpura drone',
      bn: 'সন্ধ্যার নদীর কলতান ও শান্ত তানপুরা আবহ',
    },
    narrationTranscript: {
      en: 'Chapter One: The Land We Love. Long before 1971, Bengal was shaped by water and word. Across hundreds of rivers—the Padma, the Meghna, the Jamuna—wooden boats carried grain, stories, and songs from village to village. Separated by over sixteen hundred kilometers after the 1947 Partition, the people of East Bengal held tightly to their language, their land, and their dignity.',
      bn: 'অধ্যায় এক: আমাদের প্রিয় বাংলাদেশ। ১৯৭১-এর অনেক আগে থেকেই বাংলা গড়ে উঠেছে জল ও শব্দের মায়ায়। পদ্মা, মেঘনা ও যমুনাসহ অসংখ্য নদীর বুকে কাঠের নৌকায় গ্রাম থেকে গ্রামে বয়ে গেছে ফসল, গল্প আর ভাটিয়ালি গান। ১৯৪৭-এর দেশভাগের পর ষোলো শত কিলোমিটারের ব্যবধানেও বাংলার মানুষ পরম মমতায় আগলে রেখেছিল তাদের ভাষা, মাটি আর আত্মমর্যাদা।',
    },
    keyStat: {
      value: { en: '~1,600 km', bn: 'প্রায় ১,৬০০ কিমি' },
      label: {
        en: 'Geographic separation between East & West Pakistan after 1947',
        bn: '১৯৪৭-এর পর পূর্ব ও পশ্চিম পাকিস্তানের ভৌগোলিক দূরত্ব',
      },
    },
    hotspots: [
      {
        id: 'ch1-delta',
        code: '01.A',
        x: 62,
        y: 66,
        label: { en: 'Riverine Lifelines', bn: 'নদীমাতৃক জীবনধারা' },
        date: { en: 'Pre-1971', bn: '১৯৭১-পূর্ব' },
        location: { en: 'Bengal River Delta', bn: 'বাংলা ব-দ্বীপ অঞ্চল' },
        summary: {
          en: 'Hundreds of interconnected rivers defined Bengal’s trade, seasonal rhythm, and rural identity.',
          bn: 'অসংখ্য আন্তঃসংযুক্ত নদী বাংলার বাণিজ্য, ঋতুচক্র ও গ্রামীণ জীবনের ছন্দ নির্ধারণ করত।',
        },
        details: {
          en: 'Traditional wooden country boats (nouka) served as everyday highways across monsoon plains. During the wet season, waters replenished fertile silt—a geography that later also shaped the guerrilla mobility of freedom fighters in 1971.',
          bn: 'বর্ষা ও হেমন্তে ঐতিহ্যবাহী কাঠের নৌকাই ছিল বাংলার মানুষের প্রধান যাতায়াত ও বাণিজ্যের বাহন। এই নদী ও জলাভূমির গভীর পরিচিতিই পরবর্তীকালে ১৯৭১ সালের মুক্তিযুদ্ধে গেরিলা প্রতিরোধের বড় শক্তিতে পরিণত হয়।',
        },
        factHighlight: {
          en: 'East Bengal’s jute exports earned a substantial share of Pakistan’s foreign exchange during the 1950s and 1960s.',
          bn: '১৯৫০ ও ৬০-এর দশকে পূর্ব বাংলার পাট রপ্তানি পাকিস্তানের বৈদেশিক মুদ্রা আয়ের বড় অংশ জোগান দিত।',
        },
        image: '/images/scenes/ch01-land.jpg',
        imageType: 'illustration',
        imageAlt: {
          en: 'Editorial illustration of wooden country boats gliding along a misty Bengal river at dusk',
          bn: 'গোধূলির কুয়াশাচ্ছন্ন বাংলার নদীতে ভেসে চলা কাঠের নৌকার মৌলিক শিল্পকর্ম',
        },
        credit: {
          en: 'Original Editorial Illustration for 16 December Project',
          bn: '১৬ ডিসেম্বর প্রকল্পের জন্য নির্মিত মৌলিক শিল্পকর্ম',
        },
        sourceName: { en: 'Banglapedia — Bengal Delta', bn: 'বাংলাপিডিয়া — বঙ্গীয় ব-দ্বীপ' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Bengal_Delta',
      },
      {
        id: 'ch1-village',
        code: '01.B',
        x: 80,
        y: 44,
        label: { en: 'Agrarian Heartland', bn: 'কৃষি ও গ্রামীণ জনপদ' },
        date: { en: '1947–1970', bn: '১৯৪৭–১৯৭০' },
        location: { en: 'Rural East Bengal', bn: 'গ্রামীণ পূর্ব বাংলা' },
        summary: {
          en: 'Overwhelmingly rural communities sustained Bengal’s economy through paddy, jute, and craft.',
          bn: 'ধান, পাট ও কুটিরশিল্পের ওপর নির্ভরশীল গ্রামীণ জনপদই ছিল বাংলার অর্থনীতির প্রাণশক্তি।',
        },
        details: {
          en: 'Under shadowed huts beneath banyan, mango, and coconut groves, families lived through six distinct seasons—celebrating Nabanna harvest festivals and Pohela Boishakh. Yet decades of unequal federal investment left the eastern wing starved of industrial and civic parity.',
          bn: 'বট, আম ও নারকেলগাছের ছায়ায় ছয় ঋতুর আবর্তনে উদযাপিত হতো নবান্ন ও পহেলা বৈশাখ। কিন্তু কেন্দ্রীয় রাষ্ট্রব্যবস্থার দীর্ঘ অর্থনৈতিক বৈষম্যে এই সমৃদ্ধ অঞ্চল অবকাঠামো ও শিল্পায়নের ন্যায্য অধিকার থেকে বঞ্চিত হয়।',
        },
        factHighlight: {
          en: 'Known poetically as “Sonar Bangla” (Golden Bengal), celebrating its harvest abundance and cultural warmth.',
          bn: 'ফসলের প্রাচুর্য ও সাংস্কৃতিক ঐশ্বর্যের কারণে যুগ যুগ ধরে এই ভূখণ্ড পরিচিত “সোনার বাংলা” নামে।',
        },
        image: '/images/scenes/opening-bengal.jpg',
        imageType: 'illustration',
        imageAlt: {
          en: 'Editorial illustration of silhouetted Bengal river banks beneath a red dawn horizon',
          bn: 'লাল সূর্যোদয়ের নিচে বাংলার নদীতীরের ছায়াময় মৌলিক শিল্পকর্ম',
        },
        credit: {
          en: 'Original Editorial Illustration for 16 December Project',
          bn: '১৬ ডিসেম্বর প্রকল্পের জন্য নির্মিত মৌলিক শিল্পকর্ম',
        },
        sourceName: { en: 'Banglapedia — War of Liberation Background', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধের পটভূমি' },
        sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
      {
        id: 'ch1-language',
        code: '01.C',
        x: 33,
        y: 41,
        label: { en: 'A Living Language', bn: 'প্রাণের ভাষা বাংলা' },
        date: { en: 'Centuries of Heritage', bn: 'সহস্রাব্দের ঐতিহ্য' },
        location: { en: 'Dhaka & Across Bengal', bn: 'ঢাকা ও সমগ্র বাংলা' },
        summary: {
          en: 'Bangla bound together people across faiths, regions, and classes—from Charyapada to Tagore and Nazrul.',
          bn: 'চর্যাপদ থেকে রবীন্দ্রনাথ, নজরুল, লালন ও জসীমউদ্‌দীন—বাংলা ভাষা ধর্ম-বর্ণ নির্বিশেষে মানুষকে এক সূত্রে গেঁথেছে।',
        },
        details: {
          en: 'In 1947, over half of Pakistan’s total population spoke Bengali as their mother tongue. When central authorities moved to establish Urdu as the sole state language, Bengalis recognized it as a direct threat to their cultural existence and civic rights.',
          bn: '১৯৪৭ সালে পাকিস্তানের মোট জনসংখ্যার অর্ধেকেরও বেশি মানুষের মাতৃভাষা ছিল বাংলা। তাই কেবল উর্দুকে একমাত্র রাষ্ট্রভাষা করার উদ্যোগ বাংলার মানুষ তাদের সাংস্কৃতিক অস্তিত্ব ও নাগরিক অধিকারের ওপর আঘাত হিসেবে দেখেছিল।',
        },
        factHighlight: {
          en: 'According to the 1951 census, Bengali speakers constituted roughly 56% of Pakistan’s population.',
          bn: '১৯৫১ সালের আদমশুমারি অনুযায়ী পাকিস্তানের প্রায় ৫৬ শতাংশ মানুষের মাতৃভাষা ছিল বাংলা।',
        },
        image: '/images/archive/prabhatferi-1953.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival black-and-white photograph of Bengali students walking in a Prabhatferi procession in Dhaka on 21 February 1953',
          bn: '২১ ফেব্রুয়ারি ১৯৫৩ ঢাকায় প্রভাতফেরিতে অংশ নেওয়া ছাত্রী ও শিক্ষার্থীদের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photo · Source: Ekush: Bhasa Andoloner Shachitra Itihas (via Prothom Alo archive)',
          bn: 'ঐতিহাসিক আলোকচিত্র · সূত্র: একুশ: ভাষা আন্দোলনের সচিত্র ইতিহাস (প্রথম আলো আর্কাইভ)',
        },
        sourceName: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
      },
    ],
  },
  {
    index: 1,
    id: 'the-awakening',
    number: '02',
    numberBn: '০২',
    period: { en: '1948 – 1970 · AWAKENING', bn: '১৯৪৮ – ১৯৭০ · জাগরণ' },
    location: { en: 'Dhaka University · Ramna · East Pakistan', bn: 'ঢাকা বিশ্ববিদ্যালয় · রমনা · পূর্ব বাংলা' },
    title: { en: 'THE AWAKENING', bn: 'জাগরণের সূচনা' },
    subtitle: {
      en: 'From Ekushey 1952 to the Mandate of 1970',
      bn: 'বায়ান্নর একুশে থেকে সত্তরের গণরায়',
    },
    shortDesc: {
      en: 'A peaceful demand for the mother tongue blossomed into a two-decade movement for cultural dignity, economic justice, and democratic self-rule.',
      bn: 'মাতৃভাষার মর্যাদা রক্ষার শান্তিপূর্ণ দাবি দুই দশকে রূপ নেয় সাংস্কৃতিক স্বাতন্ত্র্য, অর্থনৈতিক ন্যায়বিচার ও গণতান্ত্রিক স্বাধিকারের মহা-আন্দোলনে।',
    },
    narrative: {
      en: 'On 21 February 1952, students of the University of Dhaka and Dhaka Medical College defied Section 144 to march for Bangla. Police opened fire, killing Abul Barkat, Rafiq Uddin Ahmed, Abdul Jabbar, Abdus Salam, Shafiur Rahman (the following day), and others. Their sacrifice ignited a political consciousness that endured through the 1954 United Front victory, the 1966 Six-Point Movement, the 1969 Mass Uprising, and the decisive December 1970 general election.',
      bn: '১৯৫২ সালের ২১ ফেব্রুয়ারি ১৪৪ ধারা ভঙ্গ করে ঢাকা বিশ্ববিদ্যালয় ও ঢাকা মেডিকেল কলেজের শিক্ষার্থীরা বাংলা ভাষার দাবিতে মিছিল বের করেন। পুলিশের গুলিতে শহীদ হন সালাম, বরকত, রফিক, জব্বার, শফিউরসহ অনেকে। তাঁদের আত্মদান যে রাজনৈতিক চেতনার জন্ম দেয়, তা ১৯৫৪-এর যুক্তফ্রন্ট, ১৯৬৬-এর ছয় দফা, ১৯৬৯-এর গণঅভ্যুত্থান পেরিয়ে ১৯৭০-এর সাধারণ নির্বাচনে অভূতপূর্ব গণরায়ে রূপান্তরিত হয়।',
    },
    secondaryNote: {
      en: 'In December 1970, the Awami League led by Sheikh Mujibur Rahman won 167 of 169 seats allocated to East Pakistan in the National Assembly—an outright parliamentary majority. Yet Pakistan’s military rulers delayed and denied the transfer of power.',
      bn: '১৯৭০ সালের ডিসেম্বরে শেখ মুজিবুর রহমানের নেতৃত্বে আওয়ামী লীগ জাতীয় পরিষদে পূর্ব পাকিস্তানের ১৬৯ আসনের মধ্যে ১৬৭টি আসন জয় করে নিরঙ্কুশ সংখ্যাগরিষ্ঠতা অর্জন করে। তবু পাকিস্তানি সামরিক শাসকগোষ্ঠী নির্বাচিত প্রতিনিধিদের হাতে ক্ষমতা হস্তান্তরে অস্বীকৃতি জানায়।',
    },
    sceneImage: '/images/scenes/ch02-awakening.jpg',
    sceneCredit: {
      en: 'Original Editorial Illustration · Shaheed Minar & Monsoon Vigil',
      bn: 'মৌলিক শিল্পকর্ম · শহীদ মিনার ও প্রভাতফেরির আবহ',
    },
    accentColor: '#F42A41',
    particleMood: 'rain',
    ambientLabel: {
      en: 'Monsoon rain on Dhaka streets & low pulsing drone',
      bn: 'ঢাকার রাস্তায় বর্ষার শব্দ ও গম্ভীর আবহ সুর',
    },
    narrationTranscript: {
      en: 'Chapter Two: The Awakening. On twenty-first February nineteen fifty-two, young students stepped onto the streets of Dhaka to defend the right to speak their mother tongue. Shots were fired near Dhaka Medical College, and a generation rose from grief into resolve. Over the years that followed—through the Six-Point Movement of nineteen sixty-six, the Mass Uprising of nineteen sixty-nine, and the landslide democratic election of December nineteen seventy—East Pakistan asked for equality, representation, and justice. When the election mandate was denied, history reached a turning point.',
      bn: 'অধ্যায় দুই: জাগরণের সূচনা। ১৯৫২ সালের ২১ ফেব্রুয়ারি মায়ের ভাষার অধিকার রক্ষায় ঢাকার রাজপথে নেমে এসেছিল তরুণ শিক্ষার্থীরা। ঢাকা মেডিকেল কলেজের সামনে পুলিশের গুলিতে ঝরে পড়ে তাজা প্রাণ, আর শোক থেকে জন্ম নেয় অদম্য সংকল্প। এরপর ১৯৬৬-এর ছয় দফা, ১৯৬৯-এর গণঅভ্যুত্থান এবং ১৯৭০-এর ঐতিহাসিক নির্বাচনে বাংলার মানুষ চেয়েছিল সমতা, গণতন্ত্র ও ন্যায্য অধিকার। সেই গণরায় অস্বীকার করায় ইতিহাস এসে দাঁড়ায় এক অনিবার্য সন্ধিক্ষণে।',
    },
    keyStat: {
      value: { en: '167 / 169', bn: '১৬৭ / ১৬৯' },
      label: {
        en: 'East Pakistan National Assembly seats won in Dec 1970 election',
        bn: '১৯৭০-এর নির্বাচনে পূর্ব পাকিস্তানের ১৬৯ আসনের মধ্যে বিজিত আসন',
      },
    },
    hotspots: [
      {
        id: 'ch2-1952-rally',
        code: '02.A',
        x: 34,
        y: 66,
        label: { en: '21 February 1952 Rally', bn: '২১ ফেব্রুয়ারি ১৯৫২ মিছিল' },
        date: { en: '21 February 1952', bn: '২১ ফেব্রুয়ারি ১৯৫২' },
        location: { en: 'Dhaka University Amtala', bn: 'ঢাকা বিশ্ববিদ্যালয় আমতলা' },
        summary: {
          en: 'Students gathered at Dhaka University and marched in small groups defying the ban on assembly.',
          bn: 'ঢাকা বিশ্ববিদ্যালয়ের আমতলায় সমবেত হয়ে শিক্ষার্থীরা ১৪৪ ধারা ভেঙে ছোট ছোট দলে মিছিল শুরু করেন।',
        },
        details: {
          en: 'On 21 February 1952 (8 Falgun 1358), police launched tear gas and opened fire on demonstrators demanding official state status for Bangla. Following sustained protests, Bengali was adopted alongside Urdu as a state language in Pakistan’s 1956 Constitution (Article 214). In 1999, UNESCO proclaimed 21 February as International Mother Language Day.',
          bn: '১৯৫২ সালের ২১ ফেব্রুয়ারি (৮ ফাল্গুন ১৩৫৮) রাষ্ট্রভাষা বাংলার দাবিতে আন্দোলনরত ছাত্র-জনতার ওপর পুলিশ কাঁদানে গ্যাস ও গুলি চালায়। তীব্র আন্দোলনের মুখে ১৯৫৬ সালের সংবিধানে (অনুচ্ছেদ ২১৪) বাংলা রাষ্ট্রভাষার মর্যাদা পায়। ১৯৯৯ সালে ইউনেস্কো ২১ ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে স্বীকৃতি দেয়।',
        },
        factHighlight: {
          en: '21 February is observed worldwide as UNESCO International Mother Language Day.',
          bn: '২১ ফেব্রুয়ারি বিশ্বজুড়ে ইউনেস্কো ঘোষিত আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে পালিত হয়।',
        },
        image: '/images/archive/language-movement-1952.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival photograph of the 21 February 1952 Bengali Language Movement rally in Dhaka',
          bn: '২১ ফেব্রুয়ারি ১৯৫২ ঢাকায় ভাষা আন্দোলনের মিছিলের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph · Wikimedia Commons (Public Domain collection)',
          bn: 'ঐতিহাসিক আলোকচিত্র · উইকিমিডিয়া কমন্স',
        },
        sourceName: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
      },
      {
        id: 'ch2-shaheed-minar',
        code: '02.B',
        x: 64,
        y: 44,
        label: { en: 'The First Shaheed Minar', bn: 'প্রথম শহীদ মিনার' },
        date: { en: '23 Feb 1952 / 1953', bn: '২৩ ফেব্রুয়ারি ১৯৫২ / ১৯৫৩' },
        location: { en: 'Dhaka Medical College & DU', bn: 'ঢাকা মেডিকেল কলেজ ও ঢাবি' },
        summary: {
          en: 'Students built the first memorial overnight on 23 February 1952; though demolished days later, its spirit proved indestructible.',
          bn: '১৯৫২ সালের ২৩ ফেব্রুয়ারি রাতে শিক্ষার্থীরা প্রথম শহীদ মিনার নির্মাণ করেন; পুলিশ তা ভেঙে দিলেও চেতনা অমর হয়ে থাকে।',
        },
        details: {
          en: 'Inaugurated informally by the father of slain activist Shafiur Rahman on 24 February and demolished by police on 26 February 1952. Later, sculptor Hamidur Rahman (with Novera Ahmed) designed the iconic Central Shaheed Minar featuring a central leaning frame representing the mother protecting her fallen children against a rising crimson sun.',
          bn: '২৪ ফেব্রুয়ারি শহীদ শফিউর রহমানের পিতা প্রথম মিনারটি উদ্বোধন করেন এবং ২৬ ফেব্রুয়ারি পুলিশ তা গুঁড়িয়ে দেয়। পরবর্তীতে ভাস্কর হামিদুর রহমানের (নভেরা আহমেদের সহযোগিতায়) নকশায় নির্মিত হয় কেন্দ্রীয় শহীদ মিনার—যার অবনত স্তম্ভ ও লাল সূর্য মা ও সন্তানের চিরন্তন প্রতীক।',
        },
        factHighlight: {
          en: 'Demolished again during Operation Searchlight in March 1971 and rebuilt after independence.',
          bn: '১৯৭১-এর মার্চে অপারেশন সার্চলাইটে পুনরায় ধ্বংস করা হয় এবং স্বাধীনতার পর পুনর্নির্মিত হয়।',
        },
        image: '/images/archive/shaheed-minar-1953.png',
        imageType: 'archival',
        imageAlt: {
          en: '1953 archival photograph of a Shaheed Minar memorial built at Dhaka University bearing Bengali tribute lettering',
          bn: '১৯৫৩ সালের ২১ ফেব্রুয়ারি ঢাকা বিশ্ববিদ্যালয়ে নির্মিত শহীদ মিনারের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (21 Feb 1953) · Wikimedia Commons',
          bn: 'ঐতিহাসিক আলোকচিত্র (২১ ফেব্রুয়ারি ১৯৫৩) · উইকিমিডিয়া কমন্স',
        },
        sourceName: { en: 'Banglapedia — Shaheed Minar', bn: 'বাংলাপিডিয়া — শহীদ মিনার' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Shaheed_Minar',
      },
      {
        id: 'ch2-shok-rally',
        code: '02.C',
        x: 20,
        y: 62,
        label: { en: 'The Shok (Grief) Procession', bn: '২২ ফেব্রুয়ারির শোক মিছিল' },
        date: { en: '22 February 1952', bn: '২২ ফেব্রুয়ারি ১৯৫২' },
        location: { en: 'Old Dhaka & University Road', bn: 'পুরান ঢাকা ও বিশ্ববিদ্যালয় সড়ক' },
        summary: {
          en: 'Tens of thousands joined the day-after mourning march across Dhaka, turning a student protest into a nationwide movement.',
          bn: 'পরদিন ২২ ফেব্রুয়ারি ঢাকায় হাজার হাজার মানুষ শোক মিছিলে যোগ দিলে ছাত্র আন্দোলন রূপ নেয় সর্বজনীন গণআন্দোলনে।',
        },
        details: {
          en: 'Office workers, rickshaw-pullers, poets, and families closed shops and walked barefoot wearing black badges. The mourning song “Amar Bhaier Rokte Rangano Ekushey February” written by Abdul Gaffar Choudhury and later composed by Altaf Mahmud became the immortal anthem of Ekushey.',
          bn: 'অফিসকর্মী, শ্রমজীবী মানুষ, কবি ও সাধারণ পরিবার দোকানপাট বন্ধ করে কালো ব্যাজ পরে খালি পায়ে মিছিলে নামেন। আবদুল গাফ্‌ফার চৌধুরীর রচিত এবং শহীদ আলতাফ মাহমুদের সুরারোপিত “আমার ভাইয়ের রক্তে রাঙানো একুশে ফেব্রুয়ারি” হয়ে ওঠে একুশের অমর সংগীত।',
        },
        factHighlight: {
          en: 'Composer Altaf Mahmud was later abducted and killed in August–September 1971 for supporting the Liberation War.',
          bn: 'সুরকার আলতাফ মাহমুদ মুক্তিযুদ্ধে সহায়তার কারণে ১৯৭১ সালে পাকিস্তানি বাহিনীর হাতে শহীদ হন।',
        },
        image: '/images/archive/shok-rally-1952.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival photograph of the massive mourning rally on Dhaka University road on 22 February 1952',
          bn: '২২ ফেব্রুয়ারি ১৯৫২ ঢাকা বিশ্ববিদ্যালয় সড়কে বিশাল শোক মিছিলের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (22 Feb 1952) · Wikimedia Commons',
          bn: 'ঐতিহাসিক আলোকচিত্র (২২ ফেব্রুয়ারি ১৯৫২) · উইকিমিডিয়া কমন্স',
        },
        sourceName: { en: 'Banglapedia — Language Movement', bn: 'বাংলাপিডিয়া — ভাষা আন্দোলন' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Language_Movement',
      },
    ],
  },
  {
    index: 2,
    id: 'the-struggle',
    number: '03',
    numberBn: '০৩',
    period: { en: 'MAR – NOV 1971 · RESISTANCE', bn: 'মার্চ – নভেম্বর ১৯৭১ · প্রতিরোধ' },
    location: { en: '11 Operational Sectors · Bangladesh', bn: '১১টি রণাঙ্গন সেক্টর · বাংলাদেশ' },
    title: { en: 'THE STRUGGLE', bn: 'মুক্তির সংগ্রাম' },
    subtitle: {
      en: '7 March, Operation Searchlight & Armed Resistance',
      bn: '৭ই মার্চ, ২৫শে মার্চ ও সশস্ত্র মুক্তিযুদ্ধ',
    },
    shortDesc: {
      en: 'When peaceful non-cooperation was met with military crackdown on 25 March 1971, ordinary citizens organized into a nationwide liberation struggle.',
      bn: '২৫শে মার্চের কালরাতে নিরস্ত্র মানুষের ওপর সামরিক আক্রমণের পর সাধারণ নাগরিক, ছাত্র, কৃষক ও সৈনিকেরা গড়ে তোলেন অপ্রতিরোধ্য মুক্তিযুদ্ধ।',
    },
    narrative: {
      en: 'On 7 March 1971, before more than a million people at Dhaka’s Ramna Race Course, Sheikh Mujibur Rahman delivered his historic extempore address calling on Bengalis to prepare for emancipation and independence. On the night of 25 March, the Pakistan Army launched Operation Searchlight—attacking Dhaka University, Rajarbagh Police Lines, Peelkhana, and civilian neighborhoods. Independence was proclaimed, the Provisional Government of Bangladesh was formed on 10 April and sworn in at Mujibnagar on 17 April 1971, and the country was organized into 11 operational sectors under the Mukti Bahini.',
      bn: '১৯৭১ সালের ৭ই মার্চ ঢাকার রমনা রেসকোর্স ময়দানে দশ লক্ষাধিক মানুষের সামনে বঙ্গবন্ধু শেখ মুজিবুর রহমান তাঁর ঐতিহাসিক ভাষণে মুক্তি ও স্বাধীনতার প্রস্তুতির আহ্বান জানান। ২৫শে মার্চ রাতে পাকিস্তানি সেনাবাহিনী ‘অপারেশন সার্চলাইট’ শুরু করে ঢাকা বিশ্ববিদ্যালয়, রাজারবাগ পুলিশ লাইনস, পিলখানা ও সাধারণ জনবসতিতে হামলা চালায়। স্বাধীনতার ঘোষণার পর ১০ এপ্রিল গঠিত ও ১৭ এপ্রিল মুজিবনগরে শপথ নেওয়া প্রবাসী সরকারের নেতৃত্বে এবং ১১টি সেক্টরে বিভক্ত মুক্তিবাহিনীর মাধ্যমে শুরু হয় সর্বাত্মক প্রতিরোধ।',
    },
    secondaryNote: {
      en: 'From monsoon river ambushes to Operation Jackpot by Sector 10 naval commandos, students, farmers, factory workers, defecting East Bengal Regiment soldiers, police, Ansar, and women logistics volunteers resisted across every district.',
      bn: 'বর্ষার নদীতে গেরিলা অভিযান থেকে শুরু করে ১০ নম্বর সেক্টরের নৌ-কমান্ডোদের ‘অপারেশন জ্যাকপট’—ছাত্র, কৃষক, শ্রমিক, ইস্ট বেঙ্গল রেজিমেন্টের সৈনিক, পুলিশ, আনসার ও নারী সহযোদ্ধারা প্রতিটি জেলায় প্রতিরোধ গড়ে তোলেন।',
    },
    quote: {
      text: {
        en: '“The struggle this time is a struggle for emancipation, the struggle this time is a struggle for independence!”',
        bn: '“এবারের সংগ্রাম আমাদের মুক্তির সংগ্রাম, এবারের সংগ্রাম স্বাধীনতার সংগ্রাম!”',
      },
      attribution: {
        en: 'Bangabandhu Sheikh Mujibur Rahman · Ramna Race Course, 7 March 1971 (UNESCO Memory of the World)',
        bn: 'বঙ্গবন্ধু শেখ মুজিবুর রহমান · রমনা রেসকোর্স ময়দান, ৭ই মার্চ ১৯৭১ (ইউনেস্কো বিশ্ব প্রামাণ্য ঐতিহ্য)',
      },
      sourceUrl: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
    },
    sceneImage: '/images/scenes/ch03-struggle.jpg',
    sceneCredit: {
      en: 'Original Editorial Illustration · Monsoon Delta Resistance, 1971',
      bn: 'মৌলিক শিল্পকর্ম · ১৯৭১-এর বর্ষায় নদীপথে প্রতিরোধ',
    },
    accentColor: '#F42A41',
    particleMood: 'embers',
    ambientLabel: {
      en: 'Storm wind through marsh reeds & steady drum heartbeat',
      bn: 'বর্ষার ঝোড়ো হাওয়া ও ধীর হৃৎস্পন্দনসদৃশ আবহ',
    },
    narrationTranscript: {
      en: 'Chapter Three: The Struggle. On seventh March nineteen seventy-one, more than a million people gathered at Ramna Race Course to hear a nineteen-minute address that entered UNESCO’s Memory of the World Register. Eighteen days later, on the dark night of twenty-fifth March, Operation Searchlight began in Dhaka. In response, independence was declared on twenty-sixth March. On seventeenth April, the Provisional Government took oath under the mango trees of Mujibnagar, dividing the land into eleven operational sectors. Through monsoon rains and flooded rivers, the Mukti Bahini fought for nine relentless months.',
      bn: 'অধ্যায় তিন: মুক্তির সংগ্রাম। ১৯৭১ সালের ৭ই মার্চ রমনা রেসকোর্সে দশ লক্ষাধিক মানুষের জনসমুদ্রে উচ্চারিত হলো সেই উনিশ মিনিটের অমর ভাষণ, যা আজ ইউনেস্কোর বিশ্ব প্রামাণ্য ঐতিহ্যের অন্তর্ভুক্ত। আঠারো দিন পর ২৫শে মার্চের কালরাতে ঢাকায় শুরু হয় অপারেশন সার্চলাইট। ২৬শে মার্চ স্বাধীনতার ঘোষণার মধ্য দিয়ে শুরু হয় মুক্তিযুদ্ধ। ১৭ই এপ্রিল মুজিবনগরের আম্রকাননে শপথ নেয় প্রবাসী সরকার এবং সমগ্র দেশকে ভাগ করা হয় ১১টি রণাঙ্গন সেক্টরে। বর্ষার বৃষ্টি ও উত্তাল নদী পেরিয়ে নয় মাস ধরে অদম্য সাহসে লড়ে যায় মুক্তিবাহিনী।',
    },
    keyStat: {
      value: { en: '11 Sectors', bn: '১১টি সেক্টর' },
      label: {
        en: 'Operational commands established at the July 1971 conference',
        bn: 'জুলাই ১৯৭১-এর সম্মেলনে নির্ধারিত মুক্তিযুদ্ধের রণাঙ্গন সেক্টর',
      },
    },
    hotspots: [
      {
        id: 'ch3-march7',
        code: '03.A',
        x: 68,
        y: 35,
        label: { en: 'The Historic 7 March Speech', bn: 'ঐতিহাসিক ৭ই মার্চের ভাষণ' },
        date: { en: '7 March 1971', bn: '৭ই মার্চ ১৯৭১' },
        location: { en: 'Ramna Race Course, Dhaka', bn: 'রমনা রেসকোর্স, ঢাকা' },
        summary: {
          en: 'Delivered extempore for roughly 19 minutes before over one million people; inscribed by UNESCO on 30 October 2017.',
          bn: 'কোনো লিখিত পাণ্ডুলিপি ছাড়াই প্রায় ১৯ মিনিটের এই ভাষণ ৩০ অক্টোবর ২০১৭ ইউনেস্কোর বিশ্ব প্রামাণ্য ঐতিহ্যে যুক্ত হয়।',
        },
        details: {
          en: 'Following President Yahya Khan’s indefinite postponement of the National Assembly session on 1 March, Sheikh Mujibur Rahman outlined a comprehensive non-cooperation program, calling for the withdrawal of martial law, return of troops to barracks, inquiry into killings, and transfer of power to elected representatives—and urged every household to become a fortress if attacked.',
          bn: '১লা মার্চ জাতীয় পরিষদের অধিবেশন অনির্দিষ্টকালের জন্য স্থগিত ঘোষণার পর বঙ্গবন্ধু অসহযোগ আন্দোলনের রূপরেখা তুলে ধরেন—সামরিক আইন প্রত্যাহার, সেনাবাহিনীকে ব্যারাকে ফেরানো, গণহত্যার তদন্ত ও নির্বাচিত প্রতিনিধিদের হাতে ক্ষমতা হস্তান্তরের চার দফা দাবি জানিয়ে প্রতিটি ঘরকে দুর্গে পরিণত করার আহ্বান জানান।',
        },
        factHighlight: {
          en: 'First Bangladeshi documentary heritage inscribed in UNESCO’s Memory of the World Register (2017).',
          bn: '২০১৭ সালে ইউনেস্কোর ‘মেমোরি অব দ্য ওয়ার্ল্ড’ তালিকায় অন্তর্ভুক্ত বাংলাদেশের প্রথম প্রামাণ্য ঐতিহ্য।',
        },
        image: '/images/archive/march-7-speech-1971.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival black-and-white photograph of Sheikh Mujibur Rahman addressing the massive crowd at Ramna Race Course on 7 March 1971',
          bn: '৭ই মার্চ ১৯৭১ রমনা রেসকোর্সের জনসমুদ্রে ভাষণরত বঙ্গবন্ধু শেখ মুজিবুর রহমানের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph · PID / Liberation War Archive (7 March 1971)',
          bn: 'ঐতিহাসিক আলোকচিত্র · পিআইডি / মুক্তিযুদ্ধ আর্কাইভ (৭ মার্চ ১৯৭১)',
        },
        sourceName: { en: 'UNESCO Memory of the World', bn: 'ইউনেস্কো মেমোরি অব দ্য ওয়ার্ল্ড' },
        sourceUrl: 'https://www.unesco.org/en/memory-world/historic-7th-march-speech-bangabandhu-sheikh-mujibur-rahman',
      },
      {
        id: 'ch3-mujibnagar',
        code: '03.B',
        x: 22,
        y: 44,
        label: { en: 'Mujibnagar Government Oath', bn: 'মুজিবনগর সরকারের শপথ' },
        date: { en: '17 April 1971', bn: '১৭ এপ্রিল ১৯৭১' },
        location: { en: 'Baidyanathtala, Meherpur', bn: 'বৈদ্যনাথতলা, মেহেরপুর' },
        summary: {
          en: 'Formed on 10 April and sworn in publicly on 17 April 1971 to lead the Liberation War and global diplomacy.',
          bn: '১০ এপ্রিল গঠিত ও ১৭ এপ্রিল মেহেরপুরের বৈদ্যনাথতলায় প্রকাশ্যে শপথ নেয় স্বাধীন বাংলাদেশের প্রথম সরকার।',
        },
        details: {
          en: 'With Sheikh Mujibur Rahman named President (while imprisoned in West Pakistan), Syed Nazrul Islam served as Acting President and Tajuddin Ahmad as Prime Minister, alongside M. Mansur Ali, A.H.M. Qamaruzzaman, and Colonel (later General) M.A.G. Osmani as Commander-in-Chief of the Bangladesh Forces.',
          bn: 'পশ্চিম পাকিস্তানে বন্দি শেখ মুজিবুর রহমানকে রাষ্ট্রপতি করে সৈয়দ নজরুল ইসলাম অস্থায়ী রাষ্ট্রপতি এবং তাজউদ্দীন আহমদ প্রধানমন্ত্রী হিসেবে দায়িত্ব গ্রহণ করেন। মন্ত্রিসভায় ছিলেন এম. মনসুর আলী, এ. এইচ. এম. কামারুজ্জামান ও খন্দকার মোশতাক আহমদ এবং সর্বাধিনায়ক নিযুক্ত হন কর্নেল (পরবর্তীতে জেনারেল) এম. এ. জি. ওসমানী।',
        },
        factHighlight: {
          en: 'The Proclamation of Independence of 10 April 1971 affirmed equality, human dignity, and social justice.',
          bn: '১০ এপ্রিল ১৯৭১-এর স্বাধীনতার ঘোষণাপত্রে সাম্য, মানবিক মর্যাদা ও সামাজিক ন্যায়বিচারের অঙ্গীকার ব্যক্ত হয়।',
        },
        image: '/images/archive/mujibnagar-oath-1971.webp',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival photograph of the Mujibnagar Provisional Government oath ceremony under mango trees on 17 April 1971 with international journalists filming',
          bn: '১৭ এপ্রিল ১৯৭১ মেহেরপুরের আম্রকাননে আন্তর্জাতিক সাংবাদিকদের সামনে মুজিবনগর সরকারের শপথ অনুষ্ঠানের আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (17 April 1971) · Liberation War Archive / Dhaka Tribune collection',
          bn: 'ঐতিহাসিক আলোকচিত্র (১৭ এপ্রিল ১৯৭১) · মুক্তিযুদ্ধ আর্কাইভ',
        },
        sourceName: { en: 'Banglapedia — Mujibnagar Government', bn: 'বাংলাপিডিয়া — মুজিবনগর সরকার' },
        sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
      {
        id: 'ch3-river-boats',
        code: '03.C',
        x: 42,
        y: 70,
        label: { en: 'Mukti Bahini on the Rivers', bn: 'নদীপথে মুক্তিবাহিনী' },
        date: { en: 'Monsoon 1971', bn: 'বর্ষা ১৯৭১' },
        location: { en: 'Inland Waterways of Bengal', bn: 'বাংলার অভ্যন্তরীণ নৌপথ' },
        summary: {
          en: 'Local knowledge of flooded rivers and marshes allowed guerrilla fighters to outmaneuver heavily armed patrols.',
          bn: 'বর্ষার প্লাবিত নদী ও বিলের গভীর পরিচিতি ব্যবহার করে গেরিলা যোদ্ধারা ভারী অস্ত্রসজ্জিত বাহিনীকে ব্যতিব্যস্ত করে রাখেন।',
        },
        details: {
          en: 'Traveling barefoot in small wooden boats across haors and narrow canals, regular forces (Niyomito Bahini) and civilian guerrilla units (Gono Bahini) cut supply lines, destroyed bridges, and maintained morale across occupied rural areas alongside clandestine broadcasts from Swadhin Bangla Betar Kendra.',
          bn: 'হাওর ও খাল-বিলের ভেতর দিয়ে ছোট কাঠের নৌকায় চলাচল করে নিয়মিত বাহিনী ও গণবাহিনীর যোদ্ধারা শত্রুপক্ষের রসদ সরবরাহ বিচ্ছিন্ন করেন। একই সঙ্গে স্বাধীন বাংলা বেতার কেন্দ্রের গান ও সংবাদ সমগ্র জাতির মনোবল অটুট রাখে।',
        },
        factHighlight: {
          en: 'During the 1971 monsoon, inland waters turned much of Bangladesh into natural terrain favoring local boatmen and fighters.',
          bn: '১৯৭১-এর বর্ষায় বিস্তীর্ণ জলরাশি বাংলার মাঝি ও মুক্তিযোদ্ধাদের জন্য প্রাকৃতিক দুর্গে পরিণত হয়েছিল।',
        },
        image: '/images/archive/mukti-bahini-boats-1971.webp',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival black-and-white photograph of young Mukti Bahini freedom fighters navigating across a river in wooden boats in 1971',
          bn: '১৯৭১ সালে কাঠের নৌকায় নদী পাড়ি দেওয়া তরুণ মুক্তিযোদ্ধাদের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (1971) · Prothom Alo / Jamhoor historical collection',
          bn: 'ঐতিহাসিক আলোকচিত্র (১৯৭১) · প্রথম আলো আর্কাইভ সংগ্রহ',
        },
        sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
        sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
      {
        id: 'ch3-training',
        code: '03.D',
        x: 61,
        y: 55,
        label: { en: 'Citizens in Training', bn: 'মুক্তিযোদ্ধাদের প্রশিক্ষণ' },
        date: { en: 'May – Nov 1971', bn: 'মে – নভেম্বর ১৯৭১' },
        location: { en: 'Sector Training Camps', bn: 'সেক্টর প্রশিক্ষণ শিবির' },
        summary: {
          en: 'Students, farmers, and workers joined brief intensive training camps to defend their homeland.',
          bn: 'স্বল্পকালীন কঠোর প্রশিক্ষণ নিয়ে ছাত্র, কৃষক ও শ্রমজীবী তরুণরা দেশমাতৃকা রক্ষার যুদ্ধে অংশ নেন।',
        },
        details: {
          en: 'Organized by the Bangladesh Forces Command alongside regional sub-sectors, volunteers received basic infantry, explosive, and reconnaissance training. Over time, regular brigades—Z Force, K Force, and S Force—were formed alongside widespread local guerrilla networks.',
          bn: 'বাংলাদেশ ফোর্সেস কমান্ডের অধীনে স্বেচ্ছাসেবকেরা পদাতিক, বিস্ফোরক ও গোয়েন্দা কৌশলের প্রশিক্ষণ নেন। পরবর্তীতে নিয়মিত যুদ্ধে অংশ নিতে গঠিত হয় জেড ফোর্স, কে ফোর্স ও এস ফোর্স নামে তিনটি ব্রিগেড।',
        },
        factHighlight: {
          en: 'Three regular brigade formations—Z, K, and S Forces—fought alongside regional guerrilla units.',
          bn: 'আঞ্চলিক গেরিলা বাহিনীর পাশাপাশি জেড, কে ও এস ফোর্স নামে তিনটি নিয়মিত ব্রিগেড সম্মুখযুদ্ধে অংশ নেয়।',
        },
        image: '/images/archive/mukti-bahini-training-1971.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival photograph of Mukti Bahini freedom fighters training in an open field during 1971',
          bn: '১৯৭১ সালে খোলা মাঠে প্রশিক্ষণরত মুক্তিযোদ্ধাদের ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (1971) · Liberation War Archive / The Daily Star collection',
          bn: 'ঐতিহাসিক আলোকচিত্র (১৯৭১) · মুক্তিযুদ্ধ আর্কাইভ',
        },
        sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
        sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
    ],
  },
  {
    index: 3,
    id: 'the-sacrifice',
    number: '04',
    numberBn: '০৪',
    period: { en: '1971 · REMEMBRANCE', bn: '১৯৭১ · শ্রদ্ধা ও স্মরণ' },
    location: { en: 'Across Bangladesh & Refugee Roads', bn: 'সমগ্র বাংলাদেশ ও শরণার্থী পথ' },
    title: { en: 'THE SACRIFICE', bn: 'আত্মত্যাগের ইতিহাস' },
    subtitle: {
      en: 'Honoring the Fallen, the Displaced, and the Survivors',
      bn: 'শহীদ, বীরাঙ্গনা, শরণার্থী ও সাধারণ মানুষের স্মরণে',
    },
    shortDesc: {
      en: 'Freedom carried an immeasurable human cost—borne by ordinary families, women survivors, ten million refugees, and martyred intellectuals.',
      bn: 'স্বাধীনতার মূল্য ছিল অপরিসীম—সাধারণ পরিবার, নির্যাতিত নারী, এক কোটি শরণার্থী আর শহীদ বুদ্ধিজীবীদের আত্মত্যাগে লেখা এই ইতিহাস।',
    },
    narrative: {
      en: 'Between March and December 1971, Bangladesh endured one of the gravest humanitarian tragedies of the twentieth century. Official Bangladeshi records commemorate three million martyrs, while international scholars cite casualty estimates ranging from 300,000 to 3,000,000. Approximately 200,000 to 400,000 Bengali women endured systematic wartime sexual violence—honored in Bangladesh as Birangona (war heroines) and formally recognized as freedom fighters. Around ten million civilians sought refuge across the border in India in an operation coordinated by UNHCR.',
      bn: '১৯৭১ সালের মার্চ থেকে ডিসেম্বর পর্যন্ত বাংলাদেশ প্রত্যক্ষ করে বিংশ শতাব্দীর অন্যতম ভয়াবহ মানবিক বিপর্যয়। রাষ্ট্রীয় ইতিহাসে ত্রিশ লক্ষ শহীদের আত্মদান স্মরণ করা হয়; আন্তর্জাতিক গবেষকদের হিসাবে নিহতের সংখ্যা ৩ লক্ষ থেকে ৩০ লক্ষের মধ্যে। আনুমানিক ২ থেকে ৪ লক্ষ নারী ভয়াবহ নির্যাতনের শিকার হন—যাঁদের বীরাঙ্গনা ও মুক্তিযোদ্ধা হিসেবে সম্মানিত করা হয়েছে। জাতিসংঘ শরণার্থী সংস্থার (ইউএনএইচসিআর) সমন্বয়ে পরিচালিত ত্রাণ কার্যক্রমের পরিসংখ্যান অনুযায়ী প্রায় এক কোটি মানুষ সীমান্ত পেরিয়ে ভারতে আশ্রয় নিতে বাধ্য হন।',
    },
    secondaryNote: {
      en: 'On 14 December 1971—just two days before surrender—Pakistani forces and local auxiliary collaborators abducted and murdered scores of leading professors, doctors, journalists, writers, and artists in Dhaka and elsewhere, remembered every year as Martyred Intellectuals Day.',
      bn: 'আত্মসমর্পণের মাত্র দুই দিন আগে, ১৯৭১ সালের ১৪ই ডিসেম্বর, পরাজয় নিশ্চিত জেনে পাকিস্তানি বাহিনী ও তাদের এদেশীয় দোসররা শিক্ষক, চিকিৎসক, সাংবাদিক, সাহিত্যিক ও শিল্পীদের ধরে নিয়ে নির্মমভাবে হত্যা করে। প্রতিবছর এই দিনটি শহীদ বুদ্ধিজীবী দিবস হিসেবে গভীর শ্রদ্ধায় পালিত হয়।',
    },
    quote: {
      text: {
        en: '“In the name of the moon and sun on the sky, in the name of blood-stained soil of Bengal we vow not to forget any of our martyrs, any event of our history.”',
        bn: '“আকাশের চন্দ্র-সূর্য আর বাংলার রক্তস্নাত মাটির নামে শপথ—আমরা আমাদের কোনো শহীদকে, ইতিহাসের কোনো ঘটনাকে ভুলব না।”',
      },
      attribution: {
        en: 'Inscription at the Liberation War Museum, Dhaka (founded 22 March 1996)',
        bn: 'মুক্তিযুদ্ধ জাদুঘরের প্রস্তরফলক, ঢাকা (প্রতিষ্ঠিত ২২ মার্চ ১৯৯৬)',
      },
      sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
    },
    sceneImage: '/images/scenes/ch04-sacrifice.jpg',
    sceneCredit: {
      en: 'Original Editorial Illustration · Floating Memorial Lamps (Prodip)',
      bn: 'মৌলিক শিল্পকর্ম · নদীর বুকে ভাসমান স্মরণপ্রদীপ',
    },
    accentColor: '#A5A5A5',
    particleMood: 'memorial',
    ambientLabel: {
      en: 'Hushed midnight water & solemn resonant string pad',
      bn: 'নীরব মধ্যরাতের জলধ্বনি ও গম্ভীর শোকাবহ সুর',
    },
    narrationTranscript: {
      en: 'Chapter Four: The Sacrifice. We pause here in silence and respect. Behind every map and date stood human lives—mothers waiting by doorways, ten million refugees walking monsoon roads toward temporary camps, and hundreds of thousands of women who survived unimaginable trauma with quiet courage, later honored as Birangona. Two days before liberation, on fourteenth December nineteen seventy-one, teachers, physicians, writers, and journalists were taken from their homes and killed. We remember them not with spectacle, but with enduring dignity.',
      bn: 'অধ্যায় চার: আত্মত্যাগের ইতিহাস। এখানে আমরা নীরবে গভীর শ্রদ্ধায় মাথা নত করি। প্রতিটি মানচিত্র আর তারিখের আড়ালে ছিল মানুষের জীবন—দরজায় অপেক্ষমাণ মা, বর্ষার কাদামাখা পথে আশ্রয়ের সন্ধানে হাঁটা এক কোটি শরণার্থী এবং অবর্ণনীয় যন্ত্রণা পেরিয়ে বেঁচে থাকা লক্ষ লক্ষ বীরাঙ্গনা নারী। বিজয়ের মাত্র দুই দিন আগে, ১৪ই ডিসেম্বর ১৯৭১, অসংখ্য শিক্ষক, চিকিৎসক, লেখক ও সাংবাদিককে নিজ গৃহ থেকে তুলে নিয়ে হত্যা করা হয়। কোনো অতিরঞ্জন নয়—আমরা তাঁদের স্মরণ করি গভীর মর্যাদা ও কৃতজ্ঞতায়।',
    },
    keyStat: {
      value: { en: '~10 Million', bn: 'প্রায় ১ কোটি' },
      label: {
        en: 'Refugees displaced across borders in 1971 (UNHCR historical record)',
        bn: '১৯৭১ সালে সীমান্ত পেরিয়ে আশ্রয় নেওয়া শরণার্থী (ইউএনএইচসিআর)',
      },
    },
    hotspots: [
      {
        id: 'ch4-refugees',
        code: '04.A',
        x: 50,
        y: 62,
        label: { en: 'Ten Million Displaced', bn: 'এক কোটি শরণার্থীর পথচলা' },
        date: { en: 'April – Dec 1971', bn: 'এপ্রিল – ডিসেম্বর ১৯৭১' },
        location: { en: 'Border Roads & Camps', bn: 'সীমান্ত পথ ও শরণার্থী শিবির' },
        summary: {
          en: 'One of the largest rapid refugee migrations in modern history mobilized worldwide humanitarian relief.',
          bn: 'আধুনিক ইতিহাসের অন্যতম বৃহৎ শরণার্থী সংকট বিশ্বজুড়ে মানবিক সংহতি ও ত্রাণ তৎপরতার জন্ম দেয়।',
        },
        details: {
          en: 'Approximately 10 million refugees fled to neighboring West Bengal, Tripura, Assam, Meghalaya, and Bihar, while up to 30 million more were estimated internally displaced. For the first time in a humanitarian emergency, UNHCR served as overall focal point for UN relief assistance alongside the Government of India and international charities.',
          bn: 'প্রায় ১ কোটি মানুষ ভারতের পশ্চিমবঙ্গ, ত্রিপুরা, আসাম, মেঘালয় ও বিহারের শিবিরে আশ্রয় নেন এবং আরও বহু মানুষ দেশের অভ্যন্তরে বাস্তুচ্যুত হন। মানবিক সংকটে প্রথমবারের মতো ইউএনএইচসিআর জাতিসংঘের প্রধান সমন্বয়ক হিসেবে দায়িত্ব পালন করে।',
        },
        factHighlight: {
          en: 'In August 1971, Ravi Shankar and George Harrison organized the Concert for Bangladesh in New York to raise relief funds.',
          bn: '১৯৭১ সালের ১লা আগস্ট শরণার্থীদের সহায়তায় পণ্ডিত রবিশঙ্কর ও জর্জ হ্যারিসন নিউইয়র্কে ‘কনসার্ট ফর বাংলাদেশ’ আয়োজন করেন।',
        },
        image: '/images/archive/refugees-1971.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival black-and-white documentary photograph of East Bengali civilians walking along an unpaved road toward refugee shelters in 1971',
          bn: '১৯৭১ সালে আশ্রয়ের সন্ধানে কাঁচা সড়ক ধরে হেঁটে চলা পূর্ব বাংলার শরণার্থীদের প্রামাণ্য আলোকচিত্র',
        },
        credit: {
          en: 'Archival Documentary Photograph (1971) · Historical Refugee Relief Archive',
          bn: 'ঐতিহাসিক প্রামাণ্য আলোকচিত্র (১৯৭১) · শরণার্থী ত্রাণ আর্কাইভ',
        },
        sourceName: { en: 'UNHCR Historical Record (1971)', bn: 'ইউএনএইচসিআর ঐতিহাসিক প্রতিবেদন' },
        sourceUrl: 'https://www.unhcr.org/news/stories/unhcr-honoured-bangladesh-helping-millions-1971-conflict',
      },
      {
        id: 'ch4-intellectuals',
        code: '04.B',
        x: 24,
        y: 44,
        label: { en: '14 Dec: Martyred Intellectuals', bn: '১৪ ডিসেম্বর: শহীদ বুদ্ধিজীবী' },
        date: { en: '14 December 1971', bn: '১৪ ডিসেম্বর ১৯৭১' },
        location: { en: 'Rayerbazar & Mirpur, Dhaka', bn: 'রায়েরবাজার ও মিরপুর, ঢাকা' },
        summary: {
          en: 'Educators, physicians, journalists, lawyers, writers, and artists targeted to deprive the emerging nation of its thinkers.',
          bn: 'নবজাত রাষ্ট্রকে মেধাশূন্য করতে শিক্ষক, চিকিৎসক, সাংবাদিক, আইনজীবী, লেখক ও শিল্পীদের পরিকল্পিতভাবে হত্যা করা হয়।',
        },
        details: {
          en: 'Across the nine months—and peaking between 10 and 14 December 1971—prominent intellectuals were abducted and killed at killing fields such as Rayerbazar and Mirpur. Banglapedia and postwar inquiries document hundreds of teachers, physicians, lawyers, journalists, and artists among the martyred. The Martyred Intellectuals Memorial (Badhya Bhumi Smriti Soudho) at Rayerbazar honors their memory.',
          bn: 'নয় মাসব্যাপী এবং বিশেষত ১০–১৪ ডিসেম্বর ১৯৭১-এ বহু বরেণ্য বুদ্ধিজীবীকে ধরে নিয়ে রায়েরবাজার ও মিরপুরের বধ্যভূমিতে হত্যা করা হয়। বাংলাপিডিয়াসহ ঐতিহাসিক নথিতে অসংখ্য শিক্ষক, চিকিৎসক, আইনজীবী, সাংবাদিক ও শিল্পীর নাম নথিভুক্ত রয়েছে। রায়েরবাজার বধ্যভূমি স্মৃতিসৌধ তাঁদের অমর স্মৃতি বহন করছে।',
        },
        factHighlight: {
          en: 'The Rayerbazar memorial was designed by architects Farid U. Ahmed and Jami Al Shafi.',
          bn: 'রায়েরবাজার শহীদ বুদ্ধিজীবী স্মৃতিসৌধের স্থপতি ফরিদ উদ্দিন আহমেদ ও জামি আল শাফি।',
        },
        image: '/images/archive/smriti-soudho-savar.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Photograph of the National Martyrs Memorial (Jatiyo Smriti Soudho) at Savar reflecting calmly in its ceremonial pool',
          bn: 'সাভারে অবস্থিত জাতীয় স্মৃতিসৌধ ও সামনের জলাধারে তার শান্ত প্রতিবিম্বের আলোকচিত্র',
        },
        credit: {
          en: 'Photograph · National Martyrs’ Memorial, Savar (Architect: Syed Mainul Hossain)',
          bn: 'আলোকচিত্র · জাতীয় স্মৃতিসৌধ, সাভার (স্থপতি: সৈয়দ মাইনুল হোসেন)',
        },
        sourceName: { en: 'Banglapedia — Liberation War Museum', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ জাদুঘর' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
      },
      {
        id: 'ch4-birangona',
        code: '04.C',
        x: 72,
        y: 68,
        label: { en: 'Women of 1971 & Birangona', bn: 'মুক্তিযুদ্ধে নারী ও বীরাঙ্গনা' },
        date: { en: '1971 – Present', bn: '১৯৭১ – বর্তমান' },
        location: { en: 'Nationwide Remembrance', bn: 'দেশব্যাপী শ্রদ্ধাঞ্জলি' },
        summary: {
          en: 'Women served as fighters, nurses, couriers, shelter-givers—and hundreds of thousands endured systematic violence with resilience.',
          bn: 'নারীরা যেমন যোদ্ধা, সেবিকা, তথ্যবাহক ও আশ্রয়দাতা ছিলেন, তেমনি লক্ষ লক্ষ নারী অসীম সাহসে সহ্য করেছেন ভয়াবহ নির্যাতন।',
        },
        details: {
          en: 'Historians and oral history projects led by institutions like the Liberation War Museum document women’s vital roles both on the front lines (including Bir Protik recipients Dr. Sitara Begum and Taramon Bibi) and in sustaining families under occupation. Following independence, survivors of wartime sexual violence were honored with the title Birangona (“brave woman”), and Bangladesh formally began gazetting them as freedom fighters.',
          bn: 'বীর প্রতীক ডা. সিতারা বেগম ও তারামন বিবির মতো সম্মুখযোদ্ধা থেকে শুরু করে মুক্তিযোদ্ধাদের আশ্রয়, খাদ্য ও তথ্য জুগিয়েছেন অসংখ্য নারী। স্বাধীনতার পর মুক্তিযুদ্ধে নির্যাতিত নারীদের ‘বীরাঙ্গনা’ উপাধিতে সম্মানিত করা হয় এবং পরবর্তীতে রাষ্ট্রীয়ভাবে মুক্তিযোদ্ধার স্বীকৃতি প্রদান করা হয়।',
        },
        factHighlight: {
          en: 'Two women combatants, Captain Dr. Sitara Begum and Taramon Bibi, received the Bir Protik gallantry award.',
          bn: 'ক্যাপ্টেন ডা. সিতারা বেগম ও তারামন বিবি মুক্তিযুদ্ধে অসামান্য অবদানের জন্য ‘বীর প্রতীক’ খেতাব লাভ করেন।',
        },
        image: '/images/scenes/ch04-sacrifice.jpg',
        imageType: 'illustration',
        imageAlt: {
          en: 'Solemn illustration of glowing floating earthen oil lamps drifting over dark tranquil river water in remembrance',
          bn: 'শহীদ ও বীরাঙ্গনাদের স্মরণে শান্ত কালো জলে ভাসমান প্রদীপের মৌলিক শিল্পকর্ম',
        },
        credit: {
          en: 'Original Editorial Illustration · Memorial Vigil for the Women & Martyrs of 1971',
          bn: 'মৌলিক শিল্পকর্ম · ১৯৭১-এর নারী ও শহীদদের প্রতি শ্রদ্ধাঞ্জলি',
        },
        sourceName: { en: 'Liberation War Museum Archives', bn: 'মুক্তিযুদ্ধ জাদুঘর আর্কাইভ' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
      },
    ],
  },
  {
    index: 4,
    id: 'the-victory',
    number: '05',
    numberBn: '০৫',
    period: { en: '16 DECEMBER 1971 · CLIMAX', bn: '১৬ ডিসেম্বর ১৯৭১ · বিজয়' },
    location: { en: 'Ramna Race Course (Suhrawardy Udyan), Dhaka', bn: 'রমনা রেসকোর্স (সোহরাওয়ার্দী উদ্যান), ঢাকা' },
    title: { en: 'THE VICTORY', bn: 'মহান বিজয়' },
    subtitle: {
      en: 'Birth of a Sovereign Nation',
      bn: 'একটি স্বাধীন সার্বভৌম রাষ্ট্রের অভ্যুদয়',
    },
    shortDesc: {
      en: 'On the afternoon of 16 December 1971 in Dhaka, the Pakistan Eastern Command signed the Instrument of Surrender before joint allied forces.',
      bn: '১৯৭১ সালের ১৬ই ডিসেম্বর বিকেলে ঢাকার রেসকোর্স ময়দানে যৌথ বাহিনীর কাছে আত্মসমর্পণের দলিলে স্বাক্ষর করে পাকিস্তানি হানাদার বাহিনী।',
    },
    narrative: {
      en: 'Following India’s formal military entry on 3 December 1971 after air strikes on its western bases, the joint command of the Mukti Bahini and Indian Armed Forces (Mitra Bahini) rapidly advanced toward Dhaka. On 16 December 1971—at 16:31 IST (17:01 Dhaka time)—Lieutenant General A.A.K. Niazi signed the Instrument of Surrender alongside Lieutenant General Jagjit Singh Aurora at Ramna Race Course, witnessed by Group Captain A.K. Khandker representing the Bangladesh Forces.',
      bn: '৩রা ডিসেম্বর পাকিস্তানের বিমান হামলার পর ভারত আনুষ্ঠানিকভাবে যুদ্ধে যোগ দিলে মুক্তিবাহিনী ও ভারতীয় মিত্রবাহিনীর যৌথ কমান্ড দ্রুত ঢাকার দিকে অগ্রসর হয়। ১৯৭১ সালের ১৬ই ডিসেম্বর বিকেল ৪টা ৩১ মিনিটে ভারতীয় সময় (ঢাকা সময় বিকেল ৫টা ০১ মিনিট) রমনা রেসকোর্স ময়দানে বাংলাদেশ বাহিনীর প্রতিনিধি গ্রুপ ক্যাপ্টেন এ. কে. খন্দকারের উপস্থিতিতে লেফটেন্যান্ট জেনারেল এ. এ. কে. নিয়াজী ও যৌথ বাহিনীর অধিনায়ক লেফটেন্যান্ট জেনারেল জগজিৎ সিং অরোরা আত্মসমর্পণের দলিলে স্বাক্ষর করেন।',
    },
    secondaryNote: {
      en: 'Roughly 93,000 Pakistani military, paramilitary, and civilian personnel surrendered—recorded as the largest military surrender in personnel numbers since World War II. Across every town and village, the red-and-green flag rose above a free land.',
      bn: 'প্রায় ৯৩ হাজার পাকিস্তানি সামরিক, আধাসামরিক ও বেসামরিক সদস্য আত্মসমর্পণ করেন—যা দ্বিতীয় বিশ্বযুদ্ধের পর সবচেয়ে বড় আত্মসমর্পণ হিসেবে ইতিহাসে লিপিবদ্ধ। শহর থেকে গ্রামে স্বাধীন আকাশে উড়ে লাল-সবুজের পতাকা।',
    },
    sceneImage: '/images/scenes/ch05-victory.jpg',
    sceneCredit: {
      en: 'Original Editorial Illustration · Dawn Over Ramna Race Course',
      bn: 'মৌলিক শিল্পকর্ম · রমনা রেসকোর্সে বিজয়ের প্রভাত',
    },
    accentColor: '#F42A41',
    particleMood: 'victory',
    ambientLabel: {
      en: 'Warm triumphant harmonic swell in red & emerald dawn',
      bn: 'বিজয়ের উজ্জ্বল ও উদাত্ত ঐকতান আবহ',
    },
    narrationTranscript: {
      en: 'Chapter Five: The Victory. Sixteenth December, nineteen seventy-one. At Ramna Race Course in Dhaka—the very ground where millions had gathered on seventh March—the Instrument of Surrender was signed at four thirty-one Indian Standard Time, five oh-one Dhaka time. Approximately ninety-three thousand personnel laid down their arms before the joint Bangladesh and Indian forces. Nine months of darkness gave way to a free sky. Victory is ours. Bijoy amader.',
      bn: 'অধ্যায় পাঁচ: মহান বিজয়। ১৬ই ডিসেম্বর, ১৯৭১। ঢাকার সেই ঐতিহাসিক রমনা রেসকোর্স ময়দানে—যেখানে ৭ই মার্চ সমবেত হয়েছিল লক্ষ লক্ষ মানুষ—বিকেল ৫টা ০১ মিনিটে (ভারতীয় সময় ৪টা ৩১ মিনিটে) স্বাক্ষরিত হলো আত্মসমর্পণের দলিল। বাংলাদেশ ও ভারতীয় যৌথ বাহিনীর কাছে অস্ত্র সমর্পণ করল প্রায় ৯৩ হাজার সদস্য। নয় মাসের অন্ধকার ভেদ করে উদিত হলো স্বাধীনতার নতুন সূর্য। বিজয় আমাদের।',
    },
    keyStat: {
      value: { en: '93,000', bn: '৯৩,০০০' },
      label: {
        en: 'Approximate personnel surrendered on 16 Dec 1971',
        bn: '১৬ ডিসেম্বর ১৯৭১ আত্মসমর্পণকারী আনুমানিক সদস্যসংখ্যা',
      },
    },
    hotspots: [
      {
        id: 'ch5-surrender',
        code: '05.A',
        x: 20,
        y: 48,
        label: { en: 'Signing the Surrender', bn: 'আত্মসমর্পণ দলিলে স্বাক্ষর' },
        date: { en: '16 December 1971', bn: '১৬ ডিসেম্বর ১৯৭১' },
        location: { en: 'Ramna Race Course, Dhaka', bn: 'রমনা রেসকোর্স, ঢাকা' },
        summary: {
          en: 'Lt. Gen. A.A.K. Niazi signed the Instrument of Surrender beside Lt. Gen. J.S. Aurora as Group Capt. A.K. Khandker looked on.',
          bn: 'গ্রুপ ক্যাপ্টেন এ. কে. খন্দকারের উপস্থিতিতে লে. জে. এ. এ. কে. নিয়াজী ও লে. জে. জগজিৎ সিং অরোরা আত্মসমর্পণ দলিলে স্বাক্ষর করেন।',
        },
        details: {
          en: 'The signed document formally committed Pakistan Eastern Command to surrender all land, air, naval, and paramilitary forces in Bangladesh to the General Officer Commanding-in-Chief of the Indian and Bangladesh Forces in the Eastern Theatre, with Geneva Convention protections assured to surrendering personnel.',
          bn: 'এই দলিলের মাধ্যমে পূর্ব পাকিস্তানে অবস্থানরত পাকিস্তানের সকল স্থল, বিমান, নৌ ও আধাসামরিক বাহিনী বাংলাদেশ ও ভারতীয় যৌথ বাহিনীর পূর্বাঞ্চলীয় সর্বাধিনায়কের কাছে নিঃশর্ত আত্মসমর্পণ করে এবং জেনেভা কনভেনশন অনুযায়ী আত্মসমর্পণকারীদের নিরাপত্তা নিশ্চিত করা হয়।',
        },
        factHighlight: {
          en: 'Deputy Chief of Staff Group Captain A.K. Khandker represented the Bangladesh Forces at the historic ceremony.',
          bn: 'ঐতিহাসিক এই অনুষ্ঠানে বাংলাদেশ বাহিনীর উপপ্রধান গ্রুপ ক্যাপ্টেন এ. কে. খন্দকার বাংলাদেশের প্রতিনিধিত্ব করেন।',
        },
        image: '/images/archive/surrender-1971.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Archival black-and-white photograph of Lt. Gen. A.A.K. Niazi signing the Instrument of Surrender next to Lt. Gen. J.S. Aurora in Dhaka on 16 December 1971',
          bn: '১৬ ডিসেম্বর ১৯৭১ ঢাকায় আত্মসমর্পণের দলিলে স্বাক্ষররত লে. জে. নিয়াজী ও পাশে উপবিষ্ট লে. জে. অরোরার ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (16 Dec 1971) · Public Domain / Wikimedia Commons collection',
          bn: 'ঐতিহাসিক আলোকচিত্র (১৬ ডিসেম্বর ১৯৭১) · উইকিমিডিয়া কমন্স সংগ্রহ',
        },
        sourceName: { en: 'Banglapedia — War of Liberation', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ' },
        sourceUrl: 'https://en.banglapedia.org/index.php/War_of_Liberation,_The',
      },
      {
        id: 'ch5-witnesses',
        code: '05.B',
        x: 78,
        y: 52,
        label: { en: 'Historic Signing Table', bn: 'ঐতিহাসিক স্বাক্ষর মুহূর্ত' },
        date: { en: '16 Dec 1971 · 17:01 BST', bn: '১৬ ডিসেম্বর ১৯৭১ · বিকাল ৫:০১' },
        location: { en: 'Suhrawardy Udyan, Dhaka', bn: 'সোহরাওয়ার্দী উদ্যান, ঢাকা' },
        summary: {
          en: 'Thousands of jubilant citizens surrounded the small steel table brought out onto the winter grass of Dhaka.',
          bn: 'শীতের বিকেলে রমনা ময়দানের সবুজ ঘাসে রাখা ছোট্ট টেবিলটি ঘিরে উল্লসিত হাজারো মানুষ প্রত্যক্ষ করেন ইতিহাসের সেই ক্ষণ।',
        },
        details: {
          en: 'After signing the typed pages, Niazi removed his epaulettes and handed over his unloaded personal pistol to Aurora. Immediately thereafter, chants of “Joy Bangla” echoed across Dhaka, marking the formal birth of the independent People’s Republic of Bangladesh.',
          bn: 'স্বাক্ষর শেষে নিয়াজী তাঁর কাঁধের ব্যাজ খুলে এবং ব্যক্তিগত রিভলভার সমর্পণ করেন। মুহূর্তেই ‘জয় বাংলা’ ধ্বনিতে মুখরিত হয়ে ওঠে ঢাকার আকাশ—পৃথিবীর মানচিত্রে চূড়ান্তভাবে প্রতিষ্ঠিত হয় স্বাধীন গণপ্রজাতন্ত্রী বাংলাদেশ।',
        },
        factHighlight: {
          en: 'Bhutan and India were the first states to formally recognize Bangladesh on 6 December 1971.',
          bn: '১৯৭১ সালের ৬ই ডিসেম্বর ভুটান ও ভারত প্রথম স্বাধীন বাংলাদেশকে আনুষ্ঠানিক স্বীকৃতি দেয়।',
        },
        image: '/images/archive/surrender-signing-wide.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Front-facing archival photograph of Lt. Gen. J.S. Aurora and Lt. Gen. A.A.K. Niazi seated side by side signing the Instrument of Surrender surrounded by officers and journalists',
          bn: 'সম্মুখ দিক থেকে তোলা ১৬ ডিসেম্বর ১৯৭১ আত্মসমর্পণ দলিলে স্বাক্ষররত অরোরা ও নিয়াজীর ঐতিহাসিক আলোকচিত্র',
        },
        credit: {
          en: 'Archival Photograph (16 Dec 1971) · Press Information Bureau / Wikimedia Commons',
          bn: 'ঐতিহাসিক আলোকচিত্র (১৬ ডিসেম্বর ১৯৭১) · প্রেস ইনফরমেশন ব্যুরো / উইকিমিডিয়া কমন্স',
        },
        sourceName: { en: 'Wikipedia — Instrument of Surrender', bn: 'ঐতিহাসিক নথি — আত্মসমর্পণ দলিল' },
        sourceUrl: 'https://en.wikipedia.org/wiki/Pakistani_Instrument_of_Surrender',
      },
      {
        id: 'ch5-flag',
        code: '05.C',
        x: 78,
        y: 28,
        label: { en: 'The National Flag (Lal-Sobuj)', bn: 'জাতীয় পতাকা (লাল-সবুজ)' },
        date: { en: 'Adopted 17 January 1972', bn: 'গৃহীত ১৭ জানুয়ারি ১৯৭২' },
        location: { en: 'People’s Republic of Bangladesh', bn: 'গণপ্রজাতন্ত্রী বাংলাদেশ' },
        summary: {
          en: 'A crimson sun disc set slightly toward the hoist upon a deep bottle-green field—the enduring emblem of independent Bangladesh.',
          bn: 'গাঢ় সবুজ জমিনের ওপর পতাকাদণ্ডের দিকে সামান্য সরানো উজ্জ্বল লাল সূর্য—স্বাধীন বাংলাদেশের চিরন্তন প্রতীক।',
        },
        details: {
          en: 'First hoisted publicly at the University of Dhaka on 2 March 1971 with a golden map inside the red circle, the simplified definitive design refined by artist Quamrul Hassan was formally adopted on 17 January 1972. Official proportions fix the rectangle at 10:6, the disc radius at one-fifth of the flag length, and its center at nine-twentieths from the hoist so it appears optically centered while flying.',
          bn: '১৯৭১ সালের ২রা মার্চ ঢাকা বিশ্ববিদ্যালয়ে লাল বৃত্তের ভেতর সোনালি মানচিত্রখচিত পতাকা প্রথম প্রকাশ্যে উত্তোলন করা হয়। স্বাধীনতার পর শিল্পী কামরুল হাসানের পরিমার্জিত মানচিত্রবিহীন চূড়ান্ত নকশা ১৯৭২ সালের ১৭ই জানুয়ারি আনুষ্ঠানিকভাবে গৃহীত হয়। সরকারি বিধিমালা অনুযায়ী পতাকার অনুপাত ১০:৬, লাল বৃত্তের ব্যাসার্ধ দৈর্ঘ্যের এক-পঞ্চমাংশ এবং কেন্দ্র পতাকাদণ্ড থেকে দৈর্ঘ্যের বিশ ভাগের নয় ভাগ দূরত্বে।',
        },
        factHighlight: {
          en: 'Official ratio: 10:6 · Bottle green field · Red disc radius = 1/5 length, centered at 9/20 from hoist.',
          bn: 'সরকারি অনুপাত: ১০:৬ · গাঢ় সবুজ জমিন · লাল বৃত্তের ব্যাসার্ধ দৈর্ঘ্যের ১/৫, কেন্দ্র দণ্ড থেকে ৯/২০ অংশে।',
        },
        image: '/images/scenes/ch05-victory.jpg',
        imageType: 'illustration',
        imageAlt: {
          en: 'Original editorial illustration of Bangladesh at victory dusk beneath the crimson-and-green sky',
          bn: 'বিজয়ের গোধূলিবেলায় সবুজ ও লাল আভায় আঁকা বাংলাদেশের মৌলিক শিল্পকর্ম',
        },
        credit: {
          en: 'Original Editorial Illustration · Official 1972 Flag Rules Specification',
          bn: 'মৌলিক শিল্পকর্ম · ১৯৭২ সালের জাতীয় পতাকা বিধিমালা অনুসারে',
        },
        sourceName: { en: 'Wikipedia — Flag of Bangladesh', bn: 'ঐতিহাসিক তথ্যসূত্র — বাংলাদেশের জাতীয় পতাকা' },
        sourceUrl: 'https://en.wikipedia.org/wiki/Flag_of_Bangladesh',
      },
    ],
  },
  {
    index: 5,
    id: 'the-legacy',
    number: '06',
    numberBn: '০৬',
    period: { en: '1972 – PRESENT · FUTURE', bn: '১৯৭২ – বর্তমান · আগামী' },
    location: { en: 'Dhaka · Savar · Across Bangladesh', bn: 'ঢাকা · সাভার · সমগ্র বাংলাদেশ' },
    title: { en: 'THE LEGACY', bn: 'আগামীর বাংলাদেশ' },
    subtitle: {
      en: 'From War-Torn Soil to a Living Future',
      bn: 'ধ্বংসস্তূপ থেকে স্বপ্নের আধুনিক বাংলাদেশ',
    },
    shortDesc: {
      en: 'From rebuilding shattered bridges in 1972 to shaping architecture, education, literature, climate resilience, and technology today.',
      bn: '১৯৭২-এর বিধ্বস্ত সেতু ও গ্রাম পুনর্গঠন থেকে আজ স্থাপত্য, শিক্ষা, সাহিত্য, জলবায়ু সহনশীলতা ও প্রযুক্তিতে এগিয়ে চলা এক প্রাণবন্ত জাতি।',
    },
    narrative: {
      en: 'Emerging from nine months of devastation, Bangladesh began rebuilding roads, railways, schools, and institutions from nearly nothing. Over five decades later, it has expanded literacy, maternal and public health, women’s participation in education and industry, global cultural presence, climate adaptation leadership, and a vibrant generation of young builders, engineers, writers, and artists.',
      bn: 'নয় মাসের ধ্বংসযজ্ঞ পেরিয়ে শূন্য হাত থেকে সড়ক, রেলপথ, বিদ্যালয় ও প্রতিষ্ঠান গড়ে তোলার যাত্রা শুরু করেছিল বাংলাদেশ। পাঁচ দশকের বেশি সময় পেরিয়ে আজ সাক্ষরতা, জনস্বাস্থ্য, নারীর শিক্ষা ও কর্মসংস্থান, স্থাপত্য, সাহিত্য, জলবায়ু অভিযোজন এবং তরুণ প্রযুক্তিবিদ ও শিল্পীদের সৃজনশীলতায় দেশটি এগিয়ে চলেছে আগামীর পথে।',
    },
    secondaryNote: {
      en: 'Use the interactive era comparison below to slide between 1971 archival monochrome and the colors of modern Bangladesh—reminding us that history is not frozen behind glass; it lives in every generation.',
      bn: 'নিচের ইন্টারেক্টিভ স্লাইডার টেনে ১৯৭১-এর সাদা-কালো স্মৃতি থেকে আজকের রঙিন বাংলাদেশের রূপান্তর দেখুন—ইতিহাস কেবল জাদুঘরের কাঁচের ভেতর বন্দী নয়, তা বেঁচে থাকে প্রতিটি প্রজন্মের কর্মে ও স্বপ্নে।',
    },
    sceneImage: '/images/scenes/ch06-legacy.jpg',
    sceneCredit: {
      en: 'Original Editorial Illustration · Modern Bangladesh Rising at Dawn',
      bn: 'মৌলিক শিল্পকর্ম · ভোরের আলোয় আধুনিক বাংলাদেশ',
    },
    accentColor: '#006A4E',
    particleMood: 'dawn',
    ambientLabel: {
      en: 'Luminous emerald dawn chord & gentle horizon air',
      bn: 'ভোরের আলোকিত মৃদু সুর ও শান্ত বাতাসের আবহ',
    },
    narrationTranscript: {
      en: 'Chapter Six: The Legacy. From monochrome memory into living color, Bangladesh rebuilt its bridges, opened its classrooms, and lifted millions toward new horizons. Its spirit endures in the seven soaring concrete planes of the National Martyrs’ Memorial at Savar, in the calm geometric reflection of the Jatiyo Sangsad Bhaban, in every song sung on Ekushey morning, and in the curiosity of every young mind dreaming beyond the horizon. The story did not end in nineteen seventy-one. It lives in us.',
      bn: 'অধ্যায় ছয়: আগামীর বাংলাদেশ। সাদা-কালো স্মৃতি থেকে জীবনের রঙে ফিরে বাংলাদেশ গড়ে তুলেছে তার সেতু, খুলে দিয়েছে শিক্ষার দুয়ার, আর লক্ষ লক্ষ মানুষকে নিয়ে গেছে নতুন দিগন্তে। এর চেতনা বেঁচে আছে সাভারের জাতীয় স্মৃতিসৌধের সাতটি ঊর্ধ্বমুখী ফলকে, জাতীয় সংসদ ভবনের শান্ত প্রতিবিম্বে, একুশের প্রভাতফেরির গানে এবং প্রতিটি তরুণের আগামীর স্বপ্নে। ১৯৭১-এ গল্পের শেষ হয়নি। এই গল্প বেঁচে আছে আমাদের মাঝে।',
    },
    keyStat: {
      value: { en: '150 ft', bn: '১৫০ ফুট' },
      label: {
        en: 'Seven triangular planes of the National Martyrs’ Memorial, Savar',
        bn: 'সাভারে জাতীয় স্মৃতিসৌধের সাতটি স্তম্ভের সর্বোচ্চ উচ্চতা',
      },
    },
    hotspots: [
      {
        id: 'ch6-sangsad',
        code: '06.A',
        x: 20,
        y: 49,
        label: { en: 'Jatiyo Sangsad Bhaban', bn: 'জাতীয় সংসদ ভবন' },
        date: { en: 'Inaugurated 1982', bn: 'উদ্বোধন ১৯৮২' },
        location: { en: 'Sher-e-Bangla Nagar, Dhaka', bn: 'শেরেবাংলা নগর, ঢাকা' },
        summary: {
          en: 'Designed by architect Louis I. Kahn and surrounded by reflective lakes, celebrating light, geometry, and civic assembly.',
          bn: 'স্থপতি লুই আই কানের নকশায় ও চারপাশের জলাধারে বেষ্টিত বিশ্ববিখ্যাত এই স্থাপনা আলো, জ্যামিতি ও গণতন্ত্রের প্রতীক।',
        },
        details: {
          en: 'Construction began in the 1960s, paused during the 1971 Liberation War, and was completed in 1982 as one of the world’s largest legislative complexes—combining local red brick, poured concrete inlaid with white marble strips, and monumental circles and triangles that echo Bengal’s climate and waterways.',
          bn: '১৯৬০-এর দশকে নির্মাণ শুরু হয়ে ১৯৭১-এর মুক্তিযুদ্ধের সময় কাজ থেমে থাকে এবং স্বাধীন বাংলাদেশে ১৯৮২ সালে এটি সম্পন্ন হয়। বিশ্বের অন্যতম বৃহৎ এই সংসদ ভবন কংক্রিট, সাদা মার্বেল ও লাল ইটের সমন্বয়ে বাংলার প্রকৃতি ও জলধারার সঙ্গে এক অনন্য মেলবন্ধন রচনা করেছে।',
        },
        factHighlight: {
          en: 'Awarded the Aga Khan Award for Architecture in 1989.',
          bn: '১৯৮৯ সালে এই স্থাপনাটি সম্মানজনক আগা খান স্থাপত্য পুরস্কার লাভ করে।',
        },
        image: '/images/archive/sangsad-bhaban-dhaka.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Architectural dusk photograph of Jatiyo Sangsad Bhaban (National Parliament House of Bangladesh) mirrored in tranquil water',
          bn: 'গোধূলির শান্ত জলে প্রতিফলিত জাতীয় সংসদ ভবনের স্থাপত্য আলোকচিত্র',
        },
        credit: {
          en: 'Architectural Photograph · SOS Brutalism / ArchiMedia collection',
          bn: 'স্থাপত্য আলোকচিত্র · আর্কাইভাল স্থাপত্য সংগ্রহ',
        },
        sourceName: { en: 'Banglapedia — Jatiya Sangsad Bhaban', bn: 'বাংলাপিডিয়া — জাতীয় সংসদ ভবন' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Jatiya_Sangsad_Bhaban',
      },
      {
        id: 'ch6-memorial',
        code: '06.B',
        x: 52,
        y: 66,
        label: { en: 'National Martyrs’ Memorial', bn: 'জাতীয় স্মৃতিসৌধ, সাভার' },
        date: { en: 'Inaugurated 16 Dec 1982', bn: 'উদ্বোধন ১৬ ডিসেম্বর ১৯৮২' },
        location: { en: 'Savar, Dhaka', bn: 'সাভার, ঢাকা' },
        summary: {
          en: 'Seven nested triangular planes rising 150 feet—representing seven milestone chapters from 1952 to 1971.',
          bn: 'সাত জোড়া ত্রিভুজাকৃতি দেয়াল নিয়ে ১৫০ ফুট উঁচু এই স্মৃতিসৌধ ১৯৫২ থেকে ১৯৭১-এর সাতটি ঐতিহাসিক পর্বের প্রতীক।',
        },
        details: {
          en: 'Designed by young Bangladeshi architect Syed Mainul Hossain, selected from 57 competition entries in 1978, Jatiyo Smriti Soudho stands 35 kilometers northwest of Dhaka. Surrounded by mass graves, reflecting waters, and landscaped gardens, it gathers the nation every Victory Day and Independence Day.',
          bn: '১৯৭৮ সালের জাতীয় প্রতিযোগিতায় ৫৭টি নকশার মধ্য থেকে নির্বাচিত তরুণ স্থপতি সৈয়দ মাইনুল হোসেনের নকশায় নির্মিত এই স্মৃতিসৌধ ঢাকা থেকে প্রায় ৩৫ কিলোমিটার উত্তর-পশ্চিমে অবস্থিত। গণকবর ও শান্ত জলাধারবেষ্টিত এই প্রাঙ্গণে প্রতি বিজয় ও স্বাধীনতা দিবসে জাতি শ্রদ্ধা জানায়।',
        },
        factHighlight: {
          en: 'The seven planes symbolize 1952, 1954, 1956, 1962, 1966, 1969, and 1971.',
          bn: 'সাতটি ফলক প্রতীকীভাবে ১৯৫২, ১৯৫৪, ১৯৫৬, ১৯৬২, ১৯৬৬, ১৯৬৯ ও ১৯৭১ সালকে ধারণ করে।',
        },
        image: '/images/archive/smriti-soudho-savar.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Photograph of the National Martyrs Memorial in Savar reflected in its long water pool',
          bn: 'সাভারে জাতীয় স্মৃতিসৌধ ও সামনের জলাধারে তার প্রতিবিম্বের আলোকচিত্র',
        },
        credit: {
          en: 'Photograph · Jatiyo Smriti Soudho, Savar, Dhaka',
          bn: 'আলোকচিত্র · জাতীয় স্মৃতিসৌধ, সাভার, ঢাকা',
        },
        sourceName: { en: 'Banglapedia — National Memorial', bn: 'বাংলাপিডিয়া — জাতীয় স্মৃতিসৌধ' },
        sourceUrl: 'https://en.banglapedia.org/index.php/National_Memorial',
      },
      {
        id: 'ch6-ekushey-today',
        code: '06.C',
        x: 78,
        y: 50,
        label: { en: 'Living Cultural Identity', bn: 'জীবন্ত সাংস্কৃতিক উত্তরাধিকার' },
        date: { en: 'Every Generation', bn: 'প্রজন্ম থেকে প্রজন্মে' },
        location: { en: 'Central Shaheed Minar & Dhaka', bn: 'কেন্দ্রীয় শহীদ মিনার ও সমগ্র দেশ' },
        summary: {
          en: 'Every February, March, and December, young citizens gather with flowers, books, and art—keeping memory alive.',
          bn: 'প্রতি ফেব্রুয়ারি, মার্চ ও ডিসেম্বরে ফুল, বইমেলা, সংগীত ও শিল্পকলায় নতুন প্রজন্ম জাগ্রত রাখে মুক্তির চেতনা।',
        },
        details: {
          en: 'From the annual Amar Ekushey Book Fair at Bangla Academy to the new Agargaon galleries of the Liberation War Museum (opened April 2017), cultural preservation empowers youth to learn history critically, compassionately, and accurately.',
          bn: 'বাংলা একাডেমির অমর একুশে বইমেলা থেকে আগারগাঁওয়ে মুক্তিযুদ্ধ জাদুঘরের আধুনিক গ্যালারি (উদ্বোধন এপ্রিল ২০১৭)—সংস্কৃতি ও ইতিহাসচর্চা নতুন প্রজন্মকে সত্যনিষ্ঠ, মানবিক ও সচেতন হতে অনুপ্রাণিত করে।',
        },
        factHighlight: {
          en: 'The Liberation War Museum preserves over 10,000 artifacts collected through citizen donations.',
          bn: 'মুক্তিযুদ্ধ জাদুঘরে নাগরিকদের উদ্যোগে সংগৃহীত ১০,০০০-এরও বেশি নিদর্শন সংরক্ষিত রয়েছে।',
        },
        image: '/images/archive/central-shaheed-minar.jpg',
        imageType: 'archival',
        imageAlt: {
          en: 'Photograph of Central Shaheed Minar in Dhaka decorated with marigold flowers and wreaths on Ekushey February',
          bn: 'একুশে ফেব্রুয়ারিতে গাঁদা ফুল ও শ্রদ্ধাঞ্জলিতে সজ্জিত ঢাকার কেন্দ্রীয় শহীদ মিনারের আলোকচিত্র',
        },
        credit: {
          en: 'Photograph · Sudipto Shaheen (Flickr Creative Commons)',
          bn: 'আলোকচিত্র · সুদীপ্ত শাহীন (ক্রিয়েটিভ কমন্স)',
        },
        sourceName: { en: 'Banglapedia — Liberation War Museum', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ জাদুঘর' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
      },
      {
        id: 'ch6-lwm',
        code: '06.D',
        x: 68,
        y: 39,
        label: { en: 'Liberation War Museum', bn: 'মুক্তিযুদ্ধ জাদুঘর' },
        date: { en: 'Founded 22 March 1996', bn: 'প্রতিষ্ঠিত ২২ মার্চ ১৯৯৬' },
        location: { en: 'Agargaon, Sher-e-Bangla Nagar, Dhaka', bn: 'আগারগাঁও, শেরেবাংলা নগর, ঢাকা' },
        summary: {
          en: 'Founded through citizens’ initiative to preserve eyewitness testimonies, personal relics, and verified documents of 1971.',
          bn: 'নাগরিক উদ্যোগে প্রতিষ্ঠিত এই জাদুঘর ১৯৭১-এর প্রত্যক্ষদর্শী স্মৃতি, ব্যক্তিগত নিদর্শন ও প্রামাণ্য নথি সংরক্ষণ করে।',
        },
        details: {
          en: 'Originally inaugurated at 5 Segun Bagicha in Dhaka on 22 March 1996, the Liberation War Museum moved into its purpose-built permanent complex in Agargaon—designed by architects Tanzim Hasan Salim and Naheed Farzana—on 16 April 2017. Through mobile museum buses and student outreach, it connects young generations directly to primary sources.',
          bn: '১৯৯৬ সালের ২২শে মার্চ ঢাকার ৫ সেগুনবাগিচায় যাত্রা শুরু করা মুক্তিযুদ্ধ জাদুঘর ২০১৭ সালের ১৬ই এপ্রিল আগারগাঁওয়ে স্থপতি তানজিম হাসান সেলিম ও নাহিদ ফারজানার নকশাকৃত স্থায়ী ভবনে স্থানান্তরিত হয়। ভ্রাম্যমাণ জাদুঘর ও শিক্ষার্থী কার্যক্রমের মাধ্যমে এটি নতুন প্রজন্মকে মূল ইতিহাসের সঙ্গে যুক্ত করে।',
        },
        factHighlight: {
          en: 'Plot F11/A & F11/B, Agargaon, Dhaka 1207 — opened 16 April 2017.',
          bn: 'প্লট এফ-১১/এ ও এফ-১১/বি, আগারগাঁও, ঢাকা ১২০৭ — নতুন ভবন উদ্বোধন ১৬ এপ্রিল ২০১৭।',
        },
        image: '/images/scenes/ch06-legacy-light.jpg',
        imageType: 'illustration',
        imageAlt: {
          en: 'Bright watercolor illustration showing Jatiyo Sangsad Bhaban, river boats, and distant National Memorial',
          bn: 'উজ্জ্বল জলরঙে আঁকা জাতীয় সংসদ ভবন, নদীর নৌকা ও দূর দিগন্তে জাতীয় স্মৃতিসৌধের শিল্পকর্ম',
        },
        credit: {
          en: 'Original Watercolor Illustration · Reflection & Living Archive',
          bn: 'মৌলিক জলরঙ শিল্পকর্ম · স্মৃতি ও জীবন্ত আর্কাইভ',
        },
        sourceName: { en: 'Banglapedia — Liberation War Museum', bn: 'বাংলাপিডিয়া — মুক্তিযুদ্ধ জাদুঘর' },
        sourceUrl: 'https://en.banglapedia.org/index.php/Liberation_War_Museum',
      },
    ],
  },
];
