export type Language = 'en' | 'bn';

export interface BilingualText {
  en: string;
  bn: string;
}

export type PageId =
  | 'home'
  | 'about'
  | 'story'
  | 'gallery'
  | 'articles'
  | 'directory';

export type CursorMode = 'default' | 'drag' | 'dragging' | 'explore' | 'open' | 'view' | 'pointer';

export type SceneTone = 'dark' | 'light';

export type ForegroundType =
  | 'banyan'
  | 'reeds'
  | 'arches'
  | 'crowd'
  | 'branches'
  | 'doorway'
  | 'vigil'
  | 'flag'
  | 'modern-canopy'
  | 'none';

export interface ShaderGrade {
  tint: [number, number, number];
  brightness: number;
  contrast: number;
  sepia: number;
  vignette: number;
  waterRipple: number;
  redGlow: number;
  zoomStart: number;
  zoomEnd: number;
  panX: number;
  panY: number;
}

export interface StoryBeat {
  id: string; // matches public/audio/narration/{lang}/{id}.mp3
  globalIndex: number; // 0..17
  chapterIndex: number; // 0..5
  beatInChapter: number; // 1..3
  image: string;
  mediaType: 'illustration' | 'archival';
  mediaCredit: BilingualText;
  tone: SceneTone;
  foreground: ForegroundType;
  sublabel: BilingualText;
  caption: BilingualText;
  quoteLine?: BilingualText;
  quoteAttribution?: BilingualText;
  hotspotIds: string[];
  hotspotOverrides?: Record<string, { x: number; y: number }>;
  specialAction?: 'timeline' | 'sectors' | 'lamp' | 'flag3d' | 'compare' | 'closing';
  ambientKey: string; // matches public/audio/ambient/{ambientKey}.mp3
  particleMood: 'fireflies' | 'rain' | 'embers' | 'memorial' | 'victory' | 'dawn';
  shader: ShaderGrade;
}

export interface HotspotItem {
  id: string;
  code: string;
  x: number;
  y: number;
  label: BilingualText;
  date: BilingualText;
  location: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  factHighlight: BilingualText;
  image: string;
  imageType: 'archival' | 'illustration';
  imageAlt: BilingualText;
  credit: BilingualText;
  sourceName: BilingualText;
  sourceUrl: string;
}

export interface ChapterData {
  index: number;
  id: string;
  number: string;
  numberBn: string;
  period: BilingualText;
  location: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  shortDesc: BilingualText;
  narrative: BilingualText;
  secondaryNote: BilingualText;
  quote?: {
    text: BilingualText;
    attribution: BilingualText;
    sourceUrl?: string;
  };
  sceneImage: string;
  sceneCredit: BilingualText;
  accentColor: string;
  particleMood: 'fireflies' | 'rain' | 'embers' | 'memorial' | 'victory' | 'dawn';
  ambientLabel: BilingualText;
  narrationTranscript: BilingualText;
  hotspots: HotspotItem[];
  keyStat: {
    value: BilingualText;
    label: BilingualText;
  };
}
