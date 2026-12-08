import React from 'react';
import type { ForegroundType, SceneTone } from '../i18n/types';

interface ForegroundSilhouettesProps {
  type: ForegroundType;
  tone: SceneTone;
  /** Signed scrub ratio [-1..1] */
  scrub: number;
  /** Normalized pointer offset [-1..1] */
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  /** Emphasize full atmospheric branch framing (used on opening screen) */
  intense?: boolean;
}

/** Generate a single tapered botanical willow/bamboo leaf silhouette attached at (x,y). */
function leafPath(x: number, y: number, len: number, width: number, angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const px = -s;
  const py = c;
  const tipX = x + c * len;
  const tipY = y + s * len;
  const c1x = x + c * len * 0.34 + px * width;
  const c1y = y + s * len * 0.34 + py * width;
  const c2x = x + c * len * 0.72 + px * width * 0.42;
  const c2y = y + s * len * 0.72 + py * width * 0.42;
  const d1x = x + c * len * 0.72 - px * width * 0.42;
  const d1y = y + s * len * 0.72 - py * width * 0.42;
  const d2x = x + c * len * 0.34 - px * width;
  const d2y = y + s * len * 0.34 - py * width;
  return `M${x.toFixed(1)},${y.toFixed(1)} C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} C${d1x.toFixed(1)},${d1y.toFixed(1)} ${d2x.toFixed(1)},${d2y.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)} Z`;
}

// Precomputed connected organic willow/bamboo branch sprays (every leaf grows from its exact twig point!)
const LEFT_TWIG_LEAVES = [
  // Main sweeping upper branch (from top-left corner toward top-center-left)
  leafPath(58, 22, 92, 13, 62),
  leafPath(82, 34, 108, 14, 78),
  leafPath(112, 48, 96, 12, 54),
  leafPath(136, 58, 86, 11, 88),
  leafPath(162, 70, 94, 12, 46),
  leafPath(188, 82, 82, 10, 72),
  leafPath(214, 94, 78, 9.5, 34),
  leafPath(238, 106, 72, 9, 64),
  leafPath(264, 116, 68, 8.5, 22),
  leafPath(292, 126, 64, 8, 52),
  leafPath(318, 134, 58, 7, 14),
  leafPath(344, 140, 52, 6.5, 40),
  leafPath(146, 52, 78, 10, 12),
  leafPath(198, 74, 74, 9.5, 4),
  leafPath(252, 96, 68, 8.5, -8),
  // Secondary drooping left curtain branch
  leafPath(22, 42, 110, 15, 72),
  leafPath(34, 82, 104, 14, 86),
  leafPath(46, 120, 96, 12.5, 64),
  leafPath(56, 158, 90, 11.5, 96),
  leafPath(64, 196, 84, 10.5, 76),
  leafPath(72, 234, 74, 9.5, 102),
  leafPath(18, 150, 98, 13, 104),
  leafPath(28, 214, 88, 11, 88),
  // Inner drooping twig
  leafPath(122, 96, 88, 11, 96),
  leafPath(136, 134, 82, 10, 72),
  leafPath(148, 170, 76, 9, 104),
  leafPath(160, 206, 68, 8, 80),
].join(' ');

const LEFT_FAR_LEAVES = [
  leafPath(260, 14, 84, 10, 58),
  leafPath(296, 26, 78, 9.5, 42),
  leafPath(334, 38, 74, 9, 66),
  leafPath(368, 48, 66, 8, 32),
  leafPath(402, 58, 60, 7, 54),
  leafPath(182, 128, 72, 8.5, 78),
  leafPath(214, 158, 66, 8, 62),
  leafPath(246, 182, 58, 7, 82),
].join(' ');

const RIGHT_TWIG_LEAVES = [
  // Main sweeping right willow/bamboo branch
  leafPath(568, 22, 96, 13, 122),
  leafPath(542, 36, 112, 14, 102),
  leafPath(512, 52, 98, 12, 134),
  leafPath(486, 64, 88, 11, 94),
  leafPath(458, 78, 94, 11.5, 142),
  leafPath(432, 92, 82, 10, 110),
  leafPath(404, 106, 80, 9.5, 150),
  leafPath(378, 118, 74, 9, 118),
  leafPath(348, 132, 70, 8.5, 158),
  leafPath(318, 142, 64, 8, 128),
  leafPath(286, 150, 58, 7, 166),
  leafPath(252, 156, 52, 6.2, 142),
  leafPath(472, 58, 78, 10, 170),
  leafPath(416, 84, 72, 9, 178),
  leafPath(358, 112, 66, 8, 188),
  // Long graceful drooping curtain along right edge
  leafPath(596, 58, 110, 14, 110),
  leafPath(582, 102, 104, 13, 94),
  leafPath(570, 148, 96, 12, 120),
  leafPath(558, 192, 90, 11, 86),
  leafPath(548, 236, 84, 10, 112),
  leafPath(540, 282, 78, 9.5, 92),
  leafPath(534, 326, 70, 8.5, 106),
  leafPath(608, 168, 98, 12.5, 82),
  leafPath(602, 240, 92, 11.5, 98),
  leafPath(596, 316, 84, 10, 86),
  // Inner secondary drooping spray
  leafPath(498, 112, 86, 10.5, 88),
  leafPath(486, 152, 80, 9.5, 114),
  leafPath(474, 192, 74, 8.8, 84),
  leafPath(462, 230, 66, 8, 108),
].join(' ');

const RIGHT_LIGHT_LEAVES = [
  leafPath(522, 16, 86, 9, 126),
  leafPath(494, 32, 92, 9.5, 106),
  leafPath(464, 50, 82, 8.5, 138),
  leafPath(434, 66, 78, 8, 112),
  leafPath(402, 84, 74, 7.5, 146),
  leafPath(370, 100, 68, 7, 122),
  leafPath(338, 114, 64, 6.5, 154),
  leafPath(306, 126, 58, 6, 132),
  leafPath(274, 136, 54, 5.5, 164),
  leafPath(244, 142, 48, 5, 144),
  leafPath(446, 56, 68, 7, 174),
  leafPath(386, 86, 62, 6.5, 182),
  leafPath(478, 88, 76, 7.5, 96),
  leafPath(468, 124, 68, 7, 118),
  leafPath(458, 160, 60, 6.2, 92),
  leafPath(526, 72, 82, 8.2, 104),
  leafPath(516, 118, 74, 7.4, 88),
  leafPath(508, 164, 66, 6.5, 110),
].join(' ');

export const ForegroundSilhouettes: React.FC<ForegroundSilhouettesProps> = ({
  type,
  tone,
  scrub,
  pointer,
  reducedMotion,
  intense = false,
}) => {
  if (type === 'none') return null;

  const absScrub = Math.abs(scrub);
  const px = reducedMotion ? 0 : pointer.x * 24;
  const py = reducedMotion ? 0 : pointer.y * 14;
  const spread = reducedMotion ? 0 : absScrub * 80;
  const scaleOut = reducedMotion ? 1 : 1 + absScrub * 0.14;

  const fillDark = tone === 'light' ? '#241e19' : '#090a09';
  const fillSoft = tone === 'light' ? '#6d6459' : '#1b1d19';

  if (type === 'banyan' || type === 'branches') {
    const opacity = intense ? 0.92 : type === 'branches' ? 0.72 : 0.65;
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700"
        style={{ opacity }}
        aria-hidden="true"
      >
        {/* Top-left connected organic bamboo / willow canopy */}
        <svg
          viewBox="0 0 520 380"
          className="leaf-sway-left absolute -left-3 -top-3 w-[56vw] max-w-[540px] h-auto"
          style={{
            transform: `translate3d(${-px - spread}px, ${-py - spread * 0.4}px, 0) scale(${scaleOut})`,
            transition: 'transform 120ms ease-out',
          }}
          preserveAspectRatio="xMinYMin meet"
        >
          {/* Distant softer background spray */}
          <g fill={fillSoft} opacity="0.42">
            <path d="M180,-10 C255,14 335,40 422,68" stroke={fillSoft} strokeWidth="2.5" fill="none" />
            <path d={LEFT_FAR_LEAVES} />
          </g>
          {/* Main foreground branches */}
          <path
            d="M-10,-8 C95,30 220,96 368,146"
            stroke={fillDark}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M8,-6 C26,90 52,185 82,272"
            stroke={fillDark}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M96,42 C122,108 148,176 172,248"
            stroke={fillDark}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Fine aerial banyan roots */}
          <path
            d="M64,28 Q58,170 68,315 M112,52 Q118,162 108,285 M28,16 Q22,168 30,340"
            stroke={fillDark}
            strokeWidth="1.4"
            fill="none"
            opacity="0.55"
          />
          <path d={LEFT_TWIG_LEAVES} fill={fillDark} />
        </svg>

        {/* Top-right connected sweeping willow canopy */}
        <svg
          viewBox="0 0 640 440"
          className="leaf-sway-right absolute -right-3 -top-3 w-[58vw] max-w-[600px] h-auto"
          style={{
            transform: `translate3d(${-px + spread}px, ${-py - spread * 0.4}px, 0) scale(${scaleOut})`,
            transition: 'transform 120ms ease-out',
          }}
          preserveAspectRatio="xMaxYMin meet"
        >
          <path
            d="M652,-8 C525,40 398,118 232,162"
            stroke={fillDark}
            strokeWidth="7.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M618,-6 C586,115 552,240 526,376"
            stroke={fillDark}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M526,46 C498,118 474,192 452,278"
            stroke={fillDark}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path d={RIGHT_TWIG_LEAVES} fill={fillDark} />
        </svg>

        {/* Bottom riverside reeds & organic bank tufts */}
        <svg
          viewBox="0 0 1440 240"
          className="reed-sway absolute -bottom-2 left-0 w-full h-[20vh] max-h-[210px]"
          style={{
            transform: `translate3d(${-px * 1.1}px, ${-py * 0.5 + spread * 0.5}px, 0) scale(${1 + absScrub * 0.08})`,
            transition: 'transform 120ms ease-out',
          }}
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="bankFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={fillDark} stopOpacity="0.8" />
              <stop offset="100%" stopColor={fillDark} stopOpacity="1" />
            </linearGradient>
          </defs>
          {/* Left bank curved silhouette + slender tapered blades */}
          <path
            d="M-20,240 L-20,164 C65,180 155,204 260,224 C340,236 420,240 500,240 Z"
            fill="url(#bankFade)"
          />
          <g fill={fillDark} opacity="0.9">
            <path d="M18,236 Q32,140 62,48 Q42,142 29,236 Z" />
            <path d="M46,236 Q78,148 128,66 Q88,154 57,236 Z" />
            <path d="M74,236 Q96,160 116,96 Q102,164 84,236 Z" />
            <path d="M112,236 Q156,162 224,96 Q164,170 122,236 Z" />
            <path d="M158,236 Q192,174 252,126 Q198,180 167,236 Z" />
            <path d="M210,236 Q242,184 294,148 Q248,190 218,236 Z" />
            <path d="M274,236 Q304,196 346,168 Q308,202 282,236 Z" />
            {/* Soft feathery kashful reed tips */}
            <ellipse cx="64" cy="44" rx="5" ry="18" transform="rotate(16 64 44)" opacity="0.55" />
            <ellipse cx="131" cy="62" rx="4.5" ry="16" transform="rotate(28 131 62)" opacity="0.5" />
            <ellipse cx="228" cy="92" rx="4" ry="14" transform="rotate(38 228 92)" opacity="0.45" />
          </g>
          {/* Right bank curved silhouette + slender tapered blades */}
          <path
            d="M1460,240 L1460,152 C1365,174 1265,202 1150,224 C1065,236 985,240 905,240 Z"
            fill="url(#bankFade)"
          />
          <g fill={fillDark} opacity="0.9">
            <path d="M1422,236 Q1404,132 1372,42 Q1394,138 1411,236 Z" />
            <path d="M1386,236 Q1352,144 1296,62 Q1342,150 1375,236 Z" />
            <path d="M1344,236 Q1318,158 1288,92 Q1310,162 1334,236 Z" />
            <path d="M1298,236 Q1254,164 1188,104 Q1246,170 1288,236 Z" />
            <path d="M1242,236 Q1206,176 1144,132 Q1198,182 1232,236 Z" />
            <path d="M1176,236 Q1142,190 1088,158 Q1136,196 1168,236 Z" />
            <path d="M1108,236 Q1080,202 1040,178 Q1074,206 1100,236 Z" />
            <ellipse cx="1370" cy="38" rx="5" ry="18" transform="rotate(-16 1370 38)" opacity="0.55" />
            <ellipse cx="1293" cy="58" rx="4.5" ry="16" transform="rotate(-28 1293 58)" opacity="0.5" />
            <ellipse cx="1184" cy="100" rx="4" ry="14" transform="rotate(-38 1184 100)" opacity="0.45" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'reeds' || type === 'modern-canopy') {
    const isLight = tone === 'light';
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700"
        style={{ opacity: isLight ? 0.85 : 0.55 }}
        aria-hidden="true"
      >
        {/* Delicate connected watercolor branch sweeping from top-right */}
        <svg
          viewBox="0 0 560 280"
          className="leaf-sway-right absolute -right-2 -top-2 w-[54vw] max-w-[520px] h-auto"
          style={{
            transform: `translate3d(${-px + spread}px, ${-py - spread * 0.3}px, 0) scale(${scaleOut})`,
            transition: 'transform 120ms ease-out',
          }}
          preserveAspectRatio="xMaxYMin meet"
        >
          <path
            d="M570,-8 C472,44 368,108 228,148"
            stroke={fillDark}
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M492,38 C474,94 462,148 450,208"
            stroke={fillDark}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M538,14 C524,84 512,150 500,222"
            stroke={fillDark}
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path d={RIGHT_LIGHT_LEAVES} fill={fillDark} />
        </svg>

        {/* Faint ghosted wash branch in top-left on bright ivory scenes */}
        {isLight && (
          <svg
            viewBox="0 0 520 260"
            className="leaf-sway-left absolute -left-2 -top-2 hidden w-[36vw] max-w-[380px] h-auto sm:block"
            style={{
              transform: `translate3d(${-px - spread}px, ${-py - spread * 0.3}px, 0) scale(${scaleOut})`,
              transition: 'transform 120ms ease-out',
              opacity: 0.2,
            }}
            preserveAspectRatio="xMinYMin meet"
          >
            <path
              d="M-10,-6 C95,30 220,96 368,146"
              stroke={fillSoft}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path d={LEFT_FAR_LEAVES} fill={fillSoft} />
          </svg>
        )}
      </div>
    );
  }

  if (type === 'doorway') {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
        style={{
          transform: `translate3d(${-px * 0.5}px, ${-py * 0.35}px, 0) scale(${1 + absScrub * 0.2})`,
          transition: 'transform 120ms ease-out',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 62% at 50% 48%, transparent 38%, rgba(8,8,7,0.52) 100%)',
          }}
        />
      </div>
    );
  }

  return null;
};
