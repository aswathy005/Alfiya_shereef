import { motion } from 'framer-motion';

/**
 * Classic Islamic Rub el Hizb (8-point star) crest monogram container.
 * Used on the royal palace gate seal and architectural dividers.
 */
export function RubElHizbCrest({
  className = '',
  strokeColor = '#C5A467',
  animate = true,
}: {
  className?: string;
  strokeColor?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer whisper circle */}
      <circle
        cx="90"
        cy="90"
        r="84"
        stroke={strokeColor}
        strokeOpacity="0.28"
        strokeWidth="0.75"
        strokeDasharray="2 5"
      />
      {/* Rotating double overlapping squares (Rub el Hizb) */}
      <motion.g
        animate={animate ? { rotate: [0, 360] } : undefined}
        transition={
          animate
            ? { duration: 120, repeat: Infinity, ease: 'linear' }
            : undefined
        }
        style={{ transformOrigin: '90px 90px' }}
      >
        <rect
          x="36"
          y="36"
          width="108"
          height="108"
          stroke={strokeColor}
          strokeOpacity="0.55"
          strokeWidth="0.95"
        />
        <rect
          x="36"
          y="36"
          width="108"
          height="108"
          stroke={strokeColor}
          strokeOpacity="0.55"
          strokeWidth="0.95"
          transform="rotate(45 90 90)"
        />
      </motion.g>
      {/* Crisp inner octagonal framing circle */}
      <circle
        cx="90"
        cy="90"
        r="54"
        stroke={strokeColor}
        strokeOpacity="0.6"
        strokeWidth="1"
        fill="rgba(14, 23, 18, 0.72)"
      />
      <circle
        cx="90"
        cy="90"
        r="49"
        stroke={strokeColor}
        strokeOpacity="0.3"
        strokeWidth="0.65"
      />
    </svg>
  );
}

/**
 * Giant slowly rotating architectural geometric rosette watermark for hero & bands.
 */
export function GeometricRosette({
  className = '',
  strokeColor = '#C5A467',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
    >
      <g stroke={strokeColor} strokeWidth="0.7" strokeOpacity="0.32">
        <circle cx="200" cy="200" r="190" strokeDasharray="3 6" />
        <circle cx="200" cy="200" r="158" />
        <rect x="88" y="88" width="224" height="224" />
        <rect
          x="88"
          y="88"
          width="224"
          height="224"
          transform="rotate(45 200 200)"
        />
        <rect
          x="112"
          y="112"
          width="176"
          height="176"
          transform="rotate(22.5 200 200)"
        />
        <rect
          x="112"
          y="112"
          width="176"
          height="176"
          transform="rotate(67.5 200 200)"
        />
        <circle cx="200" cy="200" r="88" />
        <circle cx="200" cy="200" r="46" strokeDasharray="2 4" />
      </g>
    </motion.svg>
  );
}

/**
 * Refined 8-point star ornamental divider for headings and card splits.
 */
export function ArabesqueDivider({
  className = '',
  light = false,
  crescent = false,
}: {
  className?: string;
  light?: boolean;
  crescent?: boolean;
}) {
  const gold = light ? '#E2CE9F' : '#B59252';
  const line = light
    ? 'from-transparent via-[#C5A467]/40 to-[#E2CE9F]/70'
    : 'from-transparent via-[#C5A467]/35 to-[#9E7C41]/60';
  const lineRev = light
    ? 'from-[#E2CE9F]/70 via-[#C5A467]/40 to-transparent'
    : 'from-[#9E7C41]/60 via-[#C5A467]/35 to-transparent';

  return (
    <div
      className={`flex items-center justify-center gap-3.5 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-[1px] w-14 bg-gradient-to-r sm:w-24 ${line}`} />
      <svg viewBox="0 0 64 24" fill="none" className="h-5 w-14 shrink-0">
        {crescent ? (
          <>
            <path
              d="M32 3 A9 9 0 1 0 40 16 A7 7 0 1 1 32 3 Z"
              fill={gold}
              fillOpacity="0.82"
            />
            <circle cx="40.5" cy="7.5" r="1.4" fill={gold} />
            <path
              d="M12 12 L20 12 M44 12 L52 12"
              stroke={gold}
              strokeOpacity="0.55"
              strokeWidth="0.9"
            />
            <circle cx="10" cy="12" r="1.2" fill={gold} fillOpacity="0.6" />
            <circle cx="54" cy="12" r="1.2" fill={gold} fillOpacity="0.6" />
          </>
        ) : (
          <>
            {/* Center Rub el Hizb 8-point star */}
            <rect
              x="26.5"
              y="6.5"
              width="11"
              height="11"
              stroke={gold}
              strokeWidth="1"
              fill={gold}
              fillOpacity="0.1"
            />
            <rect
              x="26.5"
              y="6.5"
              width="11"
              height="11"
              stroke={gold}
              strokeWidth="1"
              fill={gold}
              fillOpacity="0.1"
              transform="rotate(45 32 12)"
            />
            <circle cx="32" cy="12" r="1.6" fill={gold} />
            {/* Side delicate diamond accents */}
            <path
              d="M16 12 L19 9.5 L22 12 L19 14.5 Z"
              stroke={gold}
              strokeOpacity="0.6"
              strokeWidth="0.8"
            />
            <path
              d="M42 12 L45 9.5 L48 12 L45 14.5 Z"
              stroke={gold}
              strokeOpacity="0.6"
              strokeWidth="0.8"
            />
            <path
              d="M4 12 H13 M51 12 H60"
              stroke={gold}
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
          </>
        )}
      </svg>
      <span className={`h-[1px] w-14 bg-gradient-to-r sm:w-24 ${lineRev}`} />
    </div>
  );
}

/**
 * Geometric Mughal corner arabesque ornament (L-bracket with filigree star).
 */
export function CornerArabesque({
  className = '',
  strokeColor = '#C5A467',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 58 V16 Q4 4 16 4 H58"
        stroke={strokeColor}
        strokeWidth="1.05"
        strokeOpacity="0.65"
      />
      <path
        d="M10 46 V20 Q10 10 20 10 H46"
        stroke={strokeColor}
        strokeWidth="0.7"
        strokeOpacity="0.38"
      />
      {/* Corner Rub el Hizb mini jewel */}
      <g transform="translate(15 15)">
        <rect
          x="-4.5"
          y="-4.5"
          width="9"
          height="9"
          stroke={strokeColor}
          strokeWidth="0.9"
          fill={strokeColor}
          fillOpacity="0.14"
        />
        <rect
          x="-4.5"
          y="-4.5"
          width="9"
          height="9"
          stroke={strokeColor}
          strokeWidth="0.9"
          transform="rotate(45)"
        />
        <circle cx="0" cy="0" r="1.2" fill={strokeColor} />
      </g>
      <circle cx="58" cy="4" r="1.6" fill={strokeColor} fillOpacity="0.7" />
      <circle cx="4" cy="58" r="1.6" fill={strokeColor} fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Pointed Mughal / ogee arch apex finial crown ornament.
 */
export function ArchFinial({
  className = '',
  strokeColor = '#C5A467',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 36 C28 34, 46 24, 60 8 C74 24, 92 34, 114 36"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.75"
      />
      <path
        d="M18 36 C36 33, 49 25, 60 13 C71 25, 84 33, 102 36"
        stroke={strokeColor}
        strokeWidth="0.65"
        strokeOpacity="0.4"
      />
      {/* Top pointed crescent/diamond finial */}
      <circle cx="60" cy="5" r="2.2" fill={strokeColor} />
      <path
        d="M55 15 L60 9 L65 15 L60 21 Z"
        stroke={strokeColor}
        strokeWidth="0.85"
        fill={strokeColor}
        fillOpacity="0.18"
      />
    </svg>
  );
}

/**
 * Minimal thin-line hanging brass Moroccan/Mughal lantern (fanoos) for the evening Reception section.
 */
export function HangingLantern({
  className = '',
  chainHeight = 84,
  swayDuration = 6.5,
  swayAngle = 2.2,
}: {
  className?: string;
  chainHeight?: number;
  swayDuration?: number;
  swayAngle?: number;
}) {
  const totalHeight = chainHeight + 108;
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{ rotate: [-swayAngle, swayAngle, -swayAngle] }}
      transition={{ duration: swayDuration, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: 'top center' }}
    >
      <div className="relative flex flex-col items-center">
        {/* Warm ambient candle halo centered around the lantern body */}
        <div
          className="pointer-events-none absolute h-40 w-40 rounded-full blur-2xl"
          style={{
            top: `${chainHeight + 8}px`,
            background:
              'radial-gradient(circle, rgba(226,206,159,0.22) 0%, rgba(197,164,103,0.08) 42%, transparent 72%)',
          }}
        />
        <svg
          width="58"
          height={totalHeight}
          viewBox={`0 0 58 ${totalHeight}`}
          fill="none"
        >
          {/* Suspension chain */}
          <line
            x1="29"
            y1="0"
            x2="29"
            y2={chainHeight}
            stroke="#C5A467"
            strokeWidth="0.9"
            strokeOpacity="0.55"
            strokeDasharray="3 3"
          />
          <g transform={`translate(0 ${chainHeight})`}>
            {/* Hanging ring & dome cap */}
            <circle
              cx="29"
              cy="4"
              r="3.2"
              stroke="#E2CE9F"
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
            <path
              d="M20 20 C20 11, 29 7, 29 7 C29 7, 38 11, 38 20 Z"
              stroke="#C5A467"
              strokeWidth="1"
              fill="#C5A467"
              fillOpacity="0.1"
            />
            <line
              x1="15"
              y1="20"
              x2="43"
              y2="20"
              stroke="#E2CE9F"
              strokeWidth="1.1"
            />
            {/* Hexagonal lantern glass body */}
            <path
              d="M17 20 L13 36 L17 66 L41 66 L45 36 L41 20 Z"
              stroke="#C5A467"
              strokeWidth="1.05"
              fill="#E2CE9F"
              fillOpacity="0.06"
            />
            {/* Delicate inner arch mullions */}
            <path
              d="M23 66 V36 C23 28, 29 24, 29 24 C29 24, 35 28, 35 36 V66"
              stroke="#E2CE9F"
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
            {/* Soft inner glowing flame */}
            <motion.ellipse
              cx="29"
              cy="49"
              rx="3.2"
              ry="6"
              fill="#F3DFAF"
              animate={{ opacity: [0.65, 1, 0.72], scaleY: [0.92, 1.08, 0.96] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '29px 53px' }}
            />
            {/* Lower pointed base & tassel */}
            <path
              d="M15 66 H43 L35 76 H23 Z"
              stroke="#C5A467"
              strokeWidth="1"
              fill="#C5A467"
              fillOpacity="0.1"
            />
            <line
              x1="29"
              y1="76"
              x2="29"
              y2="90"
              stroke="#C5A467"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <circle cx="29" cy="92.5" r="2.2" fill="#E2CE9F" fillOpacity="0.75" />
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Full-width decorative architectural border strip separating ivory and emerald sections.
 */
export function ArchBandSeparator({
  direction = 'down',
  darkColor = '#132018',
}: {
  direction?: 'down' | 'up';
  darkColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative -my-px flex w-full items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className={`block h-7 w-full sm:h-10 ${direction === 'up' ? 'rotate-180' : ''}`}
      >
        <path
          d="M0,42 L0,20 Q360,20 700,4 Q720,0 740,4 Q1080,20 1440,20 L1440,42 Z"
          fill={darkColor}
        />
        <path
          d="M0,20 Q360,20 700,4 Q720,0 740,4 Q1080,20 1440,20"
          fill="none"
          stroke="#C5A467"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
