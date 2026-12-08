import type { BilingualText, PageId } from './types';

export const UI = {
  brand: {
    date: { en: '16 DECEMBER 1971', bn: '১৬ ডিসেম্বর ১৯৭১' },
    short: { en: 'BANGLADESH', bn: 'বাংলাদেশ' },
    tagline: { en: 'A Journey to Victory', bn: 'বিজয়ের পথে যাত্রা' },
    subtitle: {
      en: 'An Interactive Historical Documentary',
      bn: 'একটি ইন্টারেক্টিভ ঐতিহাসিক প্রামাণ্য অভিজ্ঞতা',
    },
  },
  nav: {
    home: { en: 'Home', bn: 'মূল পাতা' },
    about: { en: 'About', bn: 'আমাদের কথা' },
    story: { en: 'Story & Timeline', bn: 'ইতিহাস ও কালক্রম' },
    gallery: { en: 'Gallery', bn: 'আলোকচিত্রশালা' },
    articles: { en: 'Articles', bn: 'প্রবন্ধসমূহ' },
    directory: { en: 'Directory', bn: 'ঐতিহাসিক নির্দেশিকা' },
  } as Record<PageId, BilingualText>,
  navDescriptions: {
    home: {
      en: 'Interactive six-chapter WebGL documentary',
      bn: 'ছয় অধ্যায়ের ইন্টারেক্টিভ ওয়েবজিএল প্রামাণ্য যাত্রা',
    },
    about: {
      en: 'Mission, historical integrity & methodology',
      bn: 'প্রকল্পের উদ্দেশ্য, ঐতিহাসিক সত্যতা ও নির্মাণ ভাবনা',
    },
    story: {
      en: 'Complete documentary narrative & 1947–1982 timeline',
      bn: 'সম্পূর্ণ ইতিহাস ও ১৯৪৭–১৯৮২ কালানুক্রমিক ঘটনাবলি',
    },
    gallery: {
      en: 'Verified archival photographs & editorial artworks',
      bn: 'যাচাইকৃত ঐতিহাসিক আলোকচিত্র ও মৌলিক শিল্পকর্ম',
    },
    articles: {
      en: 'In-depth educational essays with primary sources',
      bn: 'তথ্যসূত্রসমৃদ্ধ বিশ্লেষণধর্মী ঐতিহাসিক প্রবন্ধ',
    },
    directory: {
      en: 'Figures, museums, memorials & national archives',
      bn: 'বরেণ্য ব্যক্তিত্ব, জাদুঘর, স্মৃতিসৌধ ও আর্কাইভ',
    },
  } as Record<PageId, BilingualText>,
  controls: {
    menu: { en: 'Menu', bn: 'মেনু' },
    close: { en: 'Close', bn: 'বন্ধ করুন' },
    chapters: { en: 'Chapters', bn: 'অধ্যায়সমূহ' },
    soundOn: { en: 'Sound: On', bn: 'শব্দ: চালু' },
    soundOff: { en: 'Sound: Off', bn: 'শব্দ: বন্ধ' },
    skipIntro: { en: 'Skip Intro', bn: 'এড়িয়ে যান' },
    enterExperience: { en: 'Begin Story', bn: 'গল্প শুরু করুন' },
    replayIntro: { en: 'Replay Opening', bn: 'ভূমিকা দেখুন' },
    prevChapter: { en: 'Previous', bn: 'পূর্ববর্তী' },
    nextChapter: { en: 'Next', bn: 'পরবর্তী' },
    backToExperience: { en: 'Return to Story', bn: 'মূল গল্পে ফিরুন' },
    explorePrompt: { en: 'Click & Drag Down to Explore', bn: 'নিচে টেনে গল্পে প্রবেশ করুন' },
    dragNext: { en: 'Drag Down', bn: 'নিচে টানুন' },
    dragHintShort: { en: 'Drag down or scroll', bn: 'নিচে টানুন বা স্ক্রল করুন' },
    mobileExplorePrompt: { en: 'Swipe Up to Continue', bn: 'এগিয়ে যেতে উপরে সোয়াইপ করুন' },
    hideText: { en: 'Hide Text', bn: 'লেখা লুকান' },
    showText: { en: 'Show Text', bn: 'লেখা দেখুন' },
    chapterNotes: { en: 'Chapter Notes', bn: 'অধ্যায়ের বিবরণ' },
    hotspotsLabel: { en: 'Archive Note', bn: 'নিদর্শন' },
    sourceLink: { en: 'Verified Source', bn: 'যাচাইকৃত তথ্যসূত্র' },
    archivalBadge: { en: 'Archival Photograph', bn: 'ঐতিহাসিক আলোকচিত্র' },
    illustrationBadge: { en: 'Original Illustration', bn: 'মৌলিক শিল্পকর্ম' },
    openTimeline: { en: 'Timeline (1947–1982)', bn: 'কালক্রম (১৯৪৭–১৯৮২)' },
    openSectorMap: { en: '11 Liberation Sectors', bn: '১১টি মুক্তিযুদ্ধ সেক্টর' },
    openSurrender: { en: 'Surrender Record', bn: 'আত্মসমর্পণ দলিল' },
    compareEras: { en: '1971 ↔ Today', bn: '১৯৭১ ↔ আজ' },
    lightCandle: { en: 'Light a Memorial Lamp', bn: 'স্মরণপ্রদীপ জ্বালান' },
    candleLit: { en: 'Lamp Lit', bn: 'প্রদীপ প্রজ্বলিত' },
    lampsLitCount: { en: 'lit in remembrance', bn: 'টি প্রদীপ প্রজ্বলিত' },
    keyboardHint: { en: 'Drag dot, scroll, or use ↑ ↓ arrows', bn: 'বিন্দুটি টানুন, স্ক্রল করুন বা ↑ ↓ চাপুন' },
    audioSettings: { en: 'Audio & Files', bn: 'অডিও ও ফাইল' },
  },
  audio: {
    title: { en: 'Sound & Audio Tracks', bn: 'শব্দ ও অডিও ট্র্যাক' },
    music: { en: 'Main Score', bn: 'মূল সংগীত' },
    ambient: { en: 'Scene Ambience', bn: 'দৃশ্যের আবহ' },
    sfx: { en: 'Transition Cues', bn: 'রূপান্তর ধ্বনি' },
    narration: { en: 'Voice Narration', bn: 'কণ্ঠ ধারাভাষ্য' },
    readAloud: { en: 'Play Narration', bn: 'ধারাভাষ্য শুনুন' },
    stopNarration: { en: 'Stop Narration', bn: 'ধারাভাষ্য থামান' },
    volume: { en: 'Master Volume', bn: 'মূল শব্দমাত্রা' },
    transcript: { en: 'Scene Script', bn: 'দৃশ্যের পাণ্ডুলিপি' },
    hideTranscript: { en: 'Hide Script', bn: 'পাণ্ডুলিপি লুকান' },
    browserVoice: { en: 'Browser Voice Fallback', bn: 'ব্রাউজার কণ্ঠ (ফাইল না থাকলে)' },
    attached: { en: 'File Attached', bn: 'ফাইল সংযুক্ত' },
    readyForFile: { en: 'Drop file in public/audio/', bn: 'public/audio/-এ ফাইল দিন' },
    synthFallback: { en: 'Synth Fallback', bn: 'সিন্থ আবহ চালু' },
    testLocalFile: { en: 'Preview Local Audio File', bn: 'লোকাল অডিও ফাইল পরীক্ষা করুন' },
    noAutoplayNote: {
      en: 'Audio never autoplays. Drop your .mp3/.wav/.ogg files into public/audio/ — the site auto-detects and plays them with zero setup.',
      bn: 'কোনো শব্দ স্বয়ংক্রিয়ভাবে চালু হয় না। public/audio/ ফোল্ডারে আপনার .mp3/.wav/.ogg ফাইল রাখলেই ওয়েবসাইট স্বয়ংক্রিয়ভাবে সেগুলো শনাক্ত করে বাজাবে।',
    },
    rescan: { en: 'Rescan Files', bn: 'ফাইল পুনরায় খুঁজুন' },
  },
  opening: {
    eyebrow: {
      en: '16 DECEMBER 1971',
      bn: '১৬ ডিসেম্বর ১৯৭১',
    },
    title: {
      en: 'BANGLADESH',
      bn: 'বাংলাদেশ',
    },
    tagline: {
      en: 'One Story, One Struggle, One Victory.',
      bn: 'একটি গল্প, একটি সংগ্রাম, একটি বিজয়।',
    },
    subline: {
      en: 'A Journey to Victory.',
      bn: 'বিজয়ের পথে যাত্রা।',
    },
    clickDrag: {
      en: 'Click & Drag Down to Explore',
      bn: 'নিচে টেনে গল্প শুরু করুন',
    },
  },
  victory: {
    date: {
      en: '16 DECEMBER 1971',
      bn: '১৬ ডিসেম্বর ১৯৭১',
    },
    dateFull: {
      en: '16 DECEMBER 1971 · 17:01 DHAKA TIME (16:31 IST)',
      bn: '১৬ ডিসেম্বর ১৯৭১ · বিকাল ৫:০১ (ঢাকা সময়)',
    },
    headline: {
      en: 'VICTORY IS OURS.',
      bn: 'বিজয় আমাদের।',
    },
    sub: {
      en: 'At Ramna Race Course in Dhaka, nine months of struggle gave birth to a sovereign nation.',
      bn: 'ঢাকার রমনা রেসকোর্স ময়দানে নয় মাসের সংগ্রামের মধ্য দিয়ে জন্ম নিল স্বাধীন সার্বভৌম বাংলাদেশ।',
    },
    dragFlagHint: {
      en: 'Move across the sky to stir the wind',
      bn: 'আকাশে মাউস ঘুরিয়ে পতাকার বাতাস অনুভব করুন',
    },
  },
  closing: {
    legacy: {
      en: "The story didn't end in 1971. It lives in us.",
      bn: '১৯৭১-এ গল্পের শেষ হয়নি। এই গল্প বেঁচে আছে আমাদের মাঝে।',
    },
    tribute: {
      en: 'Our deepest respect to those whose sacrifices made our freedom possible.',
      bn: 'যাদের আত্মত্যাগে আমাদের স্বাধীনতা, তাদের প্রতি বিনম্র শ্রদ্ধা।',
    },
    dayLine: {
      en: '16 DECEMBER — VICTORY DAY',
      bn: '১৬ ডিসেম্বর — মহান বিজয় দিবস',
    },
    projectLine: {
      en: 'BANGLADESH — A JOURNEY TO VICTORY.',
      bn: 'বাংলাদেশ — বিজয়ের পথে যাত্রা।',
    },
    footerLocation: {
      en: '1971 · DHAKA · BANGLADESH',
      bn: '১৯৭১ · ঢাকা · বাংলাদেশ',
    },
    createdBy: {
      en: 'Created by Naziur Rahman',
      bn: 'নির্মাতা: নাজিউর রহমান',
    },
    coda: {
      en: 'A story worth remembering. A history worth sharing. A freedom worth honoring.',
      bn: 'যে গল্প মনে রাখার। যে ইতিহাস ছড়িয়ে দেওয়ার। যে স্বাধীনতা চিরদিন সম্মান করার।',
    },
    actionHeading: {
      en: 'KEEP THE MEMORY ALIVE',
      bn: 'স্মৃতি বাঁচিয়ে রাখুন',
    },
    actionBody: {
      en: 'Record the memories of elders who lived through 1971, visit the Liberation War Museum in Dhaka, and share verified history with the next generation.',
      bn: 'যাঁরা ১৯৭১ দেখেছেন তাঁদের স্মৃতি সংরক্ষণ করুন, ঢাকার মুক্তিযুদ্ধ জাদুঘর পরিদর্শন করুন এবং নতুন প্রজন্মের কাছে সত্য ইতিহাস তুলে ধরুন।',
    },
    actionCta: {
      en: 'EXPLORE ARCHIVE',
      bn: 'আলোকচিত্রশালা দেখুন',
    },
  },
  a11y: {
    skipToContent: { en: 'Skip to main content', bn: 'মূল বিষয়বস্তুতে যান' },
    chapterRegion: { en: 'Interactive Historical Documentary', bn: 'ইন্টারেক্টিভ ঐতিহাসিক প্রামাণ্য অভিজ্ঞতা' },
    openMenu: { en: 'Open navigation menu', bn: 'নেভিগেশন মেনু খুলুন' },
    openChapters: { en: 'Open chapter selector', bn: 'অধ্যায় নির্বাচন তালিকা খুলুন' },
    switchLanguage: { en: 'Switch language', bn: 'ভাষা পরিবর্তন করুন' },
    toggleAudio: { en: 'Toggle sound', bn: 'শব্দ চালু/বন্ধ করুন' },
  },
};
