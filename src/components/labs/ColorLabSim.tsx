import {
  Check,
  Cog,
  Droplet,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ScienceModule } from '../../types/science';

interface ColorLabSimProps {
  module: ScienceModule;
  unlocked: boolean;
  onUnlockSticker: () => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
}

type PaintKey = 'merah' | 'kuning' | 'biru' | 'putih' | 'hitam';

interface PaintOption {
  key: PaintKey;
  label: string;
  hex: string;
  ink: string;
  shade: string;
  border: string;
}

const PAINTS: PaintOption[] = [
  {
    key: 'merah',
    label: 'Merah',
    hex: '#D92D20',
    ink: '#FFFFFF',
    shade: '#A61B12',
    border: '#B42318',
  },
  {
    key: 'kuning',
    label: 'Kuning',
    hex: '#FACC15',
    ink: '#3F2D00',
    shade: '#D3A400',
    border: '#D9B000',
  },
  {
    key: 'biru',
    label: 'Biru',
    hex: '#1D4ED8',
    ink: '#FFFFFF',
    shade: '#1538A3',
    border: '#1A43BE',
  },
  {
    key: 'putih',
    label: 'Putih',
    hex: '#FFFFFF',
    ink: '#213547',
    shade: '#C3D7E7',
    border: '#B7CFE2',
  },
  {
    key: 'hitam',
    label: 'Hitam',
    hex: '#26324B',
    ink: '#FFFFFF',
    shade: '#121A2B',
    border: '#1B2438',
  },
];

interface MixResult {
  hex: string;
  name: string;
  description: string;
  discoveryTag: string | null;
}

const MISSIONS = [
  { id: 'oranye', label: 'Oranye', hint: 'Merah + Kuning' },
  { id: 'hijau', label: 'Hijau', hint: 'Kuning + Biru' },
  { id: 'ungu', label: 'Ungu', hint: 'Merah + Biru' },
];

function computePaintMix(drops: Record<PaintKey, number>): MixResult {
  const { merah, kuning, biru, putih, hitam } = drops;
  const total = merah + kuning + biru + putih + hitam;

  if (total === 0) {
    return {
      hex: '#E0F2FE',
      name: 'Air Jernih',
      description:
        'Gelas masih berisi air bening. Pilih warna di bawah untuk meneteskan cat!',
      discoveryTag: null,
    };
  }

  // Determine base chromatic mix in RYB painter space
  const colorTotal = merah + kuning + biru;
  let r = 240;
  let g = 248;
  let b = 255;
  let baseName = 'Air Bening';
  let desc = 'Campuran warna yang unik!';
  let discoveryTag: string | null = null;

  if (colorTotal > 0) {
    const rW = merah / colorTotal;
    const yW = kuning / colorTotal;
    const bW = biru / colorTotal;

    // RYB -> RGB perceptual paint blend
    r = Math.round(239 * rW + 250 * yW + 37 * bW + (rW > 0 && yW > 0 ? 18 : 0));
    g = Math.round(68 * rW + 204 * yW + 99 * bW + (yW > 0 && bW > 0 ? 55 : 0));
    b = Math.round(68 * rW + 21 * yW + 235 * bW);

    // Refine true green when yellow + blue dominate without red
    if (kuning > 0 && biru > 0 && merah === 0) {
      r = Math.round(34 + (yW > bW ? 40 : 0));
      g = Math.round(175 + yW * 30);
      b = Math.round(78 + bW * 60);
      baseName =
        yW > bW * 1.4
          ? 'Hijau Muda'
          : bW > yW * 1.4
            ? 'Hijau Toska'
            : 'Hijau Daun';
      desc =
        'Kuning dan Biru bersatu menjadi warna Hijau seperti daun segar!';
      discoveryTag = 'hijau';
    } else if (merah > 0 && kuning > 0 && biru === 0) {
      r = 249;
      g = Math.round(115 + yW * 45);
      b = 22;
      baseName = 'Oranye Jeruk';
      desc =
        'Merah dan Kuning berpadu hangat menjadi Oranye seperti buah jeruk!';
      discoveryTag = 'oranye';
    } else if (merah > 0 && biru > 0 && kuning === 0) {
      r = Math.round(126 + rW * 35);
      g = 48;
      b = Math.round(190 + bW * 35);
      baseName = 'Ungu Anggur';
      desc = 'Merah dan Biru bertemu menjadi warna Ungu seperti buah anggur!';
      discoveryTag = 'ungu';
    } else if (merah > 0 && kuning > 0 && biru > 0) {
      r = 132;
      g = 86;
      b = 54;
      baseName = 'Cokelat Tanah';
      desc =
        'Tiga warna utama bercampur menjadi warna Cokelat hangat seperti tanah kebun!';
      discoveryTag = 'cokelat';
    } else if (merah > 0) {
      r = 239;
      g = 68;
      b = 68;
      baseName = 'Merah Meriah';
      desc = 'Warna Merah cerah seperti buah stroberi dan kumbang taman!';
    } else if (kuning > 0) {
      r = 250;
      g = 204;
      b = 21;
      baseName = 'Kuning Mentari';
      desc = 'Warna Kuning ceria seperti sinar matahari pagi!';
    } else if (biru > 0) {
      r = 37;
      g = 99;
      b = 235;
      baseName = 'Biru Langit';
      desc = 'Warna Biru sejuk seperti langit dan kolam air!';
    }
  } else if (putih > 0 && hitam === 0) {
    r = 255;
    g = 255;
    b = 255;
    baseName = 'Putih Susu';
    desc = 'Air berubah menjadi Putih bersih seperti awan kapas!';
  } else if (hitam > 0 && putih === 0) {
    r = 30;
    g = 41;
    b = 59;
    baseName = 'Hitam Malam';
    desc = 'Warna Hitam gelap seperti langit malam berbintang!';
  } else {
    r = 148;
    g = 163;
    b = 184;
    baseName = 'Abu-Abu Awan';
    desc = 'Putih dan Hitam bercampur menjadi warna Abu-abu!';
  }

  // Apply tint (putih) and shade (hitam)
  if (colorTotal > 0 && (putih > 0 || hitam > 0)) {
    const tintFactor = Math.min(0.65, putih * 0.18);
    const shadeFactor = Math.min(0.65, hitam * 0.18);
    r = Math.round(r + (255 - r) * tintFactor - r * shadeFactor);
    g = Math.round(g + (255 - g) * tintFactor - g * shadeFactor);
    b = Math.round(b + (255 - b) * tintFactor - b * shadeFactor);

    if (putih > hitam && merah > 0 && kuning === 0 && biru === 0) {
      baseName = 'Merah Muda';
      desc = 'Merah ditambah Putih menjadi Merah Muda yang lembut!';
      discoveryTag = 'pink';
    } else if (putih > hitam) {
      baseName = `${baseName} Pastel`;
      desc = `Tambahan warna Putih membuat ${baseName} terlihat lebih lembut dan terang!`;
    } else if (hitam > putih) {
      baseName = `${baseName} Tua`;
      desc = 'Tambahan warna Hitam membuat warnanya menjadi lebih pekat dan gelap!';
    }
  }

  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));

  return {
    hex: `rgb(${r}, ${g}, ${b})`,
    name: baseName,
    description: desc,
    discoveryTag,
  };
}

function LalaAvatar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="lala-ear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="45%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="46" fill="#E6F8FF" />
      <path
        d="M13 72a35 35 0 0 1 70 0"
        fill="none"
        stroke="#BFEFFF"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <g
        stroke="#264260"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse
          cx="33"
          cy="31"
          rx="9"
          ry="21"
          fill="#FFFDF8"
          transform="rotate(-10 33 31)"
        />
        <ellipse
          cx="33"
          cy="31"
          rx="4"
          ry="13"
          fill="url(#lala-ear)"
          transform="rotate(-10 33 31)"
        />
        <ellipse
          cx="64"
          cy="31"
          rx="9"
          ry="21"
          fill="#FFFDF8"
          transform="rotate(10 64 31)"
        />
        <ellipse
          cx="64"
          cy="31"
          rx="4"
          ry="13"
          fill="url(#lala-ear)"
          transform="rotate(10 64 31)"
        />
        <circle cx="48" cy="56" r="25" fill="#FFFDF8" />
        <ellipse cx="40" cy="53" rx="3.2" ry="4" fill="#264260" stroke="none" />
        <ellipse cx="57" cy="53" rx="3.2" ry="4" fill="#264260" stroke="none" />
        <circle cx="41" cy="51.5" r="1" fill="#FFFFFF" stroke="none" />
        <circle cx="58" cy="51.5" r="1" fill="#FFFFFF" stroke="none" />
        <path d="M48 59.5c-1.8-1.8-4.8-1.8-4.8 1 0 2.4 4.8 5.4 4.8 5.4s4.8-3 4.8-5.4c0-2.8-3-2.8-4.8-1Z" fill="#FB7185" />
        <path d="M43 69c3 2.8 7 2.8 10 0" fill="none" />
        <circle cx="30" cy="64" r="4" fill="#FDA4AF" stroke="none" opacity="0.7" />
        <circle cx="66" cy="64" r="4" fill="#FDA4AF" stroke="none" opacity="0.7" />
        <path d="M20 58l8 2M20 66l8-2M76 58l-8 2M76 66l-8-2" strokeWidth="2.2" />
      </g>
      <g transform="rotate(14 72 36)">
        <rect
          x="65"
          y="23"
          width="14"
          height="5"
          rx="2.5"
          fill="#FBBF24"
          stroke="#264260"
          strokeWidth="2.5"
        />
        <rect
          x="68"
          y="27"
          width="8"
          height="20"
          rx="3"
          fill="#FFFFFF"
          stroke="#264260"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

function KidScientist({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 170 220"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="#264260"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="70" cy="207" rx="19" ry="8" fill="#7DD3FC" />
        <ellipse cx="111" cy="207" rx="19" ry="8" fill="#7DD3FC" />
        <path d="M72 172v26M108 172v26" fill="none" />
        <path
          d="M55 112c-13 5-20 15-22 30l-4 27h108l-4-27c-2-15-9-25-22-30-18-9-38-9-56 0Z"
          fill="#FFFFFF"
        />
        <path d="M71 108l14 16 14-16" fill="#E6F8FF" />
        <path d="M53 130l-20 20M119 130l20 20" fill="none" />
        <circle cx="28" cy="155" r="9" fill="#F8C9A4" />
        <circle cx="144" cy="155" r="9" fill="#F8C9A4" />
        <circle cx="85" cy="70" r="38" fill="#F8C9A4" />
        <path
          d="M59 49c-3-13 5-23 16-24 1 9 7 14 16 14 4 0 7-1 9-3 2 6 0 11-3 15"
          fill="#5B3A29"
        />
        <circle cx="47" cy="73" r="9" fill="#F8C9A4" />
        <circle cx="123" cy="73" r="9" fill="#F8C9A4" />
        <rect
          x="53"
          y="55"
          width="64"
          height="29"
          rx="14.5"
          fill="#EAFBFF"
          strokeWidth="4.5"
        />
        <circle cx="72" cy="69" r="10" fill="#A5E8FF" strokeWidth="4" />
        <circle cx="99" cy="69" r="10" fill="#A5E8FF" strokeWidth="4" />
        <path d="M82 69h7" fill="none" strokeWidth="4" />
        <path d="M77 92c5 4 11 4 16 0" fill="none" />
        <circle cx="62" cy="88" r="5" fill="#FDA4AF" stroke="none" opacity="0.75" />
        <circle cx="108" cy="88" r="5" fill="#FDA4AF" stroke="none" opacity="0.75" />
        <circle cx="85" cy="150" r="3.2" fill="#7DD3FC" stroke="none" />
        <circle cx="85" cy="164" r="3.2" fill="#7DD3FC" stroke="none" />
        <g transform="rotate(-20 28 155)">
          <rect
            x="18"
            y="131"
            width="18"
            height="42"
            rx="9"
            fill="#F3FDFF"
            strokeWidth="4"
          />
          <path
            d="M21 155h12v12a6 6 0 0 1-12 0Z"
            fill="#F472B6"
            stroke="none"
          />
        </g>
      </g>
    </svg>
  );
}

function LabFlask({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#264260" strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(38 42)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              x="-6"
              y="-31"
              width="12"
              height="16"
              rx="4"
              fill="#A5E8FF"
              strokeWidth="4"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="21" fill="#D9F5FF" strokeWidth="4.5" />
          <circle r="7" fill="#FFFFFF" strokeWidth="4" />
        </g>
        <path
          d="M95 60h28l4 19 36 78c7 15-4 30-20 30H75c-16 0-27-15-20-30l36-78Z"
          fill="#F3FDFF"
          strokeWidth="5"
        />
        <path
          d="M83 143h52l23 43c6 11-2 23-14 23H74c-12 0-20-12-14-23Z"
          fill="#86EFAC"
          strokeWidth="0"
        />
        <path
          d="M93 139c8-5 18-5 26 0"
          fill="none"
          strokeWidth="4"
          stroke="#4ADE80"
        />
        <rect
          x="96"
          y="43"
          width="26"
          height="20"
          rx="7"
          fill="#FBCFE8"
          strokeWidth="4.5"
        />
        <circle cx="99" cy="180" r="5" fill="#FFFFFF" strokeWidth="3" />
        <circle cx="121" cy="194" r="3.5" fill="#FFFFFF" strokeWidth="2.5" />
        <circle cx="112" cy="164" r="4" fill="#FFFFFF" strokeWidth="2.5" />
        <path
          d="M143 37l6 13 14 2-10 10 2 14-12-6-12 6 2-14-10-10 14-2Z"
          fill="#FDE047"
          strokeWidth="4"
        />
        <circle cx="168" cy="105" r="6" fill="#BFEFFF" strokeWidth="3" />
        <circle cx="31" cy="125" r="4.5" fill="#FBCFE8" strokeWidth="2.5" />
        <circle cx="20" cy="93" r="3" fill="#FDE68A" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

function Beaker({
  color,
  totalDrops,
  name,
}: {
  color: string;
  totalDrops: number;
  name: string;
}) {
  const fillPct = Math.min(0.86, 0.26 + totalDrops * 0.06);
  const innerTop = 70;
  const innerHeight = 188;
  const liquidOffset = (1 - fillPct) * innerHeight;

  return (
    <svg
      viewBox="24 36 192 258"
      className="h-full w-auto max-w-full overflow-visible"
      role="img"
      aria-label={`Gelas beaker berisi cairan berwarna ${name}`}
    >
      <defs>
        <linearGradient id="beaker-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ECFAFF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#D9F3FF" stopOpacity="0.9" />
        </linearGradient>
        <clipPath id="beaker-inner">
          <path d="M58 64 L182 64 L188 238 Q190 264 164 264 L76 264 Q50 264 52 238 Z" />
        </clipPath>
        <filter id="liquid-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>

      <ellipse cx="120" cy="280" rx="76" ry="10" fill="#9CC9DC" opacity="0.35" />

      {/* glass body */}
      <path
        d="M58 64 L182 64 L188 238 Q190 264 164 264 L76 264 Q50 264 52 238 Z"
        fill="url(#beaker-glass)"
      />

      {/* liquid */}
      <g clipPath="url(#beaker-inner)">
        <g
          style={{
            transform: `translateY(${liquidOffset}px)`,
            transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <rect
            x="38"
            y={innerTop}
            width="164"
            height={innerHeight + 18}
            fill={color}
            style={{ transition: 'fill 500ms ease' }}
          />
          <path
            className="beaker-wave"
            d="M-40 74 Q -12 62 16 74 T 72 74 T 128 74 T 184 74 T 240 74 T 296 74 V 100 H -40 Z"
            fill={color}
            style={{ transition: 'fill 500ms ease' }}
            filter="url(#liquid-soft)"
          />
          <ellipse
            cx="120"
            cy={innerTop + 1}
            rx="76"
            ry="7"
            fill="#FFFFFF"
            opacity="0.26"
          />
          {totalDrops > 0 && (
            <g fill="#FFFFFF">
              <circle
                cx="86"
                cy="222"
                r="5"
                opacity="0.45"
                className="animate-bubble"
              />
              <circle
                cx="139"
                cy="232"
                r="3.5"
                opacity="0.35"
                className="animate-bubble"
                style={{ animationDelay: '0.8s' }}
              />
              <circle
                cx="112"
                cy="240"
                r="3"
                opacity="0.4"
                className="animate-bubble"
                style={{ animationDelay: '1.4s' }}
              />
            </g>
          )}
        </g>
      </g>

      {/* glass rim + outline */}
      <path
        d="M50 56 L190 56 L182 64 M58 64 L52 238 Q50 264 76 264 L164 264 Q190 264 188 238 L182 64"
        fill="none"
        stroke="#264260"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 56 Q120 44 190 56"
        fill="none"
        stroke="#264260"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M50 56 L42 48"
        fill="none"
        stroke="#264260"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* measurement marks */}
      <g stroke="#4D6C86" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <path d="M62 117h14M62 157h10M62 197h14" />
      </g>

      {/* glass shine */}
      <path
        d="M70 82 L66 232"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M174 88 L177 214"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function ColorLabSim({
  module,
  unlocked,
  onUnlockSticker,
  isSpeaking,
  onSpeak,
}: ColorLabSimProps) {
  const [drops, setDrops] = useState<Record<PaintKey, number>>({
    merah: 0,
    kuning: 0,
    biru: 0,
    putih: 0,
    hitam: 0,
  });
  const [discovered, setDiscovered] = useState<string[]>([]);
  const [splashKey, setSplashKey] = useState(0);
  const [lastPaint, setLastPaint] = useState<PaintOption | null>(null);

  const totalDrops =
    drops.merah + drops.kuning + drops.biru + drops.putih + drops.hitam;
  const result = useMemo(() => computePaintMix(drops), [drops]);
  const isFull = totalDrops >= 10;

  const handleAddDrop = (paint: PaintOption) => {
    if (isFull) return;
    const nextDrops = { ...drops, [paint.key]: drops[paint.key] + 1 };
    setDrops(nextDrops);
    setSplashKey((k) => k + 1);
    setLastPaint(paint);

    const nextResult = computePaintMix(nextDrops);
    if (
      nextResult.discoveryTag &&
      ['hijau', 'oranye', 'ungu'].includes(nextResult.discoveryTag)
    ) {
      const tag = nextResult.discoveryTag;
      if (!discovered.includes(tag)) {
        const updated = [...discovered, tag];
        setDiscovered(updated);
        if (updated.length >= 3) {
          onUnlockSticker();
        }
      }
    }
  };

  const handleReset = () => {
    setDrops({ merah: 0, kuning: 0, biru: 0, putih: 0, hitam: 0 });
    setLastPaint(null);
  };

  return (
    <div className="relative mx-auto flex h-full w-full max-w-[1680px] flex-col gap-[clamp(8px,1.2vh,14px)] overflow-hidden px-[clamp(8px,1.8vw,26px)] py-[clamp(8px,1.4vh,16px)]">
      {/* playful background doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <span className="absolute left-[4%] top-[34%] h-3 w-3 rounded-full bg-[#FBBF24]/70" />
        <span className="absolute right-[6%] top-[58%] h-4 w-4 rounded-full bg-[#F472B6]/40" />
        <span className="absolute bottom-[16%] left-[12%] h-2.5 w-2.5 rounded-full bg-[#38BDF8]/70" />
        <span className="absolute right-[22%] top-[24%] h-2 w-2 rounded-full bg-[#A78BFA]/70" />
        <svg
          className="absolute left-[28%] top-[47%] h-6 w-6 text-[#FBBF24] opacity-70"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 1.8l2.6 6.1 6.6.6-5 4.3 1.5 6.4L12 15.9l-5.7 3.3 1.5-6.4-5-4.3 6.6-.6Z" />
        </svg>
        <svg
          className="absolute bottom-[30%] right-[30%] h-5 w-5 text-[#34D399] opacity-60"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 1.8l2.6 6.1 6.6.6-5 4.3 1.5 6.4L12 15.9l-5.7 3.3 1.5-6.4-5-4.3 6.6-.6Z" />
        </svg>
      </div>

      {/* Story card */}
      <section className="storybook-card animate-rise-in relative flex shrink-0 flex-col gap-1 overflow-hidden rounded-[clamp(20px,2.4vw,30px)] border-[3px] border-white/90 bg-white/85 px-[clamp(10px,1.6vw,20px)] py-[clamp(7px,1vh,12px)] shadow-[0_14px_30px_-18px_rgba(38,66,96,0.45)] backdrop-blur-sm">
        <div className="flex w-full items-center gap-[clamp(8px,1.2vw,14px)]">
          <div className="relative shrink-0">
            <LalaAvatar className="h-[clamp(46px,8.2vh,76px)] w-auto animate-float-slow drop-shadow-[0_5px_8px_rgba(38,66,96,0.15)]" />
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-[#FDE047] text-[10px] font-black text-[#7C4A00] shadow-sm"
            >
              ★
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h1 className="font-display text-[clamp(15px,2.3vh,24px)] font-extrabold leading-tight text-[#1E2A4A] max-sm:text-[16px]">
                {module.guideName}
              </h1>
              <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[clamp(9px,1.3vh,11px)] font-extrabold text-[#075985] max-sm:hidden">
                {module.guideRole}
              </span>
            </div>
            <p className="mt-0.5 hidden max-w-[115ch] text-[clamp(11px,1.65vh,14px)] font-semibold leading-snug text-[#43596E] sm:line-clamp-2">
              {module.storyPrompt}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSpeak(module.storyPrompt, 'warna-story')}
            aria-pressed={isSpeaking}
            className="group inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl border-b-4 border-[#0A5C74] bg-[#0E7490] px-3 py-2 text-[clamp(11px,1.5vh,14px)] font-extrabold text-white shadow-[0_8px_18px_-10px_rgba(14,116,144,0.85)] transition-[transform,filter] duration-150 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[2px] active:border-b-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] sm:px-4"
          >
            {isSpeaking ? (
              <VolumeX className="h-[clamp(15px,2.2vh,19px)] w-auto shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="h-[clamp(15px,2.2vh,19px)] w-auto shrink-0" aria-hidden="true" />
            )}
            <span>{isSpeaking ? 'Hentikan' : 'Bacakan Cerita'}</span>
          </button>
        </div>

        <p className="line-clamp-2 w-full max-w-[115ch] text-[clamp(11px,1.65vh,14px)] font-semibold leading-snug text-[#43596E] sm:hidden">
          {module.storyPrompt}
        </p>
      </section>

      {/* Mixing table with cartoon lab buddies */}
      <div className="relative z-10 flex min-h-0 flex-1 items-stretch justify-center gap-[clamp(0px,1.2vw,30px)]">
        {/* Left sticker: kid scientist */}
        <div className="relative hidden min-h-0 items-center justify-center sm:flex sm:w-[clamp(118px,16vw,300px)] sm:shrink-0">
          <Cog
            className="absolute left-[1%] top-[5%] h-[clamp(30px,7vh,66px)] w-auto animate-gear text-[#FDBA74] drop-shadow-[0_4px_6px_rgba(38,66,96,0.12)]"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <KidScientist className="h-[clamp(140px,38vh,350px)] w-auto max-w-full animate-sway drop-shadow-[0_14px_18px_rgba(38,66,96,0.18)]" />
          <svg
            aria-hidden="true"
            className="absolute right-[1%] top-[14%] h-[clamp(13px,2.4vh,24px)] w-auto text-[#F472B6] animate-twinkle"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1.8l2.6 6.1 6.6.6-5 4.3 1.5 6.4L12 15.9l-5.7 3.3 1.5-6.4-5-4.3 6.6-.6Z" />
          </svg>
          <span
            aria-hidden="true"
            className="absolute right-[12%] top-[34%] h-[clamp(8px,1.6vh,15px)] w-[clamp(8px,1.6vh,15px)] rounded-full border-2 border-white bg-[#7DD3FC]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[16%] left-[6%] h-[clamp(6px,1.2vh,11px)] w-[clamp(6px,1.2vh,11px)] rounded-full bg-[#FDE047] shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
          />
        </div>

        <section className="mixing-table animate-rise-in relative flex min-h-0 w-full max-w-[clamp(320px,56vw,880px)] flex-col overflow-hidden rounded-[clamp(24px,3vw,42px)] border-[3px] border-white/95 bg-white/90 shadow-[0_24px_0_-12px_rgba(14,116,144,0.10),0_34px_60px_-30px_rgba(38,66,96,0.55)] backdrop-blur-sm [animation-delay:80ms] max-sm:max-w-full">
          {/* corner doodles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-32 w-32 rounded-full bg-[#FDE68A]/50 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-36 w-36 rounded-full bg-[#A7F3D0]/50 blur-2xl"
          />

          <div className="relative z-10 flex items-start justify-between gap-3 px-[clamp(12px,1.8vw,24px)] pt-[clamp(9px,1.4vh,15px)]">
            <div className="flex min-w-0 items-center gap-[clamp(8px,1.1vw,14px)]">
              <span
                aria-hidden="true"
                className="h-[clamp(34px,5.4vh,50px)] w-[clamp(34px,5.4vh,50px)] shrink-0 rounded-2xl border-[3px] border-white shadow-[0_0_0_2px_rgba(38,66,96,0.12),0_6px_14px_-6px_rgba(38,66,96,0.5)]"
                style={{ backgroundColor: result.hex }}
              />
              <div className="min-w-0">
                <p className="text-[clamp(9px,1.25vh,11px)] font-extrabold uppercase tracking-[0.08em] text-[#0E7490]">
                  <span className="sm:hidden">Meja Campur Warna</span>
                  <span className="hidden sm:inline">Meja Campur Warna · Maks. 10 tetes</span>
                </p>
                <h2
                  key={result.name}
                  className="animate-name-pop flex min-w-0 items-center gap-1.5 font-display text-[clamp(22px,4vh,40px)] font-extrabold leading-[1.05] text-[#1E2A4A] max-sm:text-[24px]"
                >
                  <span className="truncate">{result.name}</span>
                  {result.discoveryTag && (
                    <Sparkles
                      className="h-[clamp(15px,2.4vh,22px)] w-auto shrink-0 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  )}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              disabled={totalDrops === 0}
              aria-label="Kosongkan Gelas"
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-2 border-[#C9E2F0] bg-white px-2.5 py-2 text-[clamp(10px,1.45vh,13px)] font-extrabold text-[#264260] shadow-[0_4px_0_#D5EAF5] transition-[transform,background-color] duration-150 hover:bg-[#F0FAFF] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] sm:px-3.5"
            >
              <RotateCcw
                className="h-[clamp(14px,2.1vh,18px)] w-auto shrink-0"
                aria-hidden="true"
              />
              <span className="max-sm:hidden">Kosongkan Gelas</span>
            </button>
          </div>

        {/* Beaker stage */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-[clamp(8px,2vw,24px)] py-1">
          <svg
            aria-hidden="true"
            className="absolute left-[9%] top-[10%] h-[clamp(11px,2vh,20px)] w-auto text-[#FBBF24] animate-twinkle"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1.8l2.6 6.1 6.6.6-5 4.3 1.5 6.4L12 15.9l-5.7 3.3 1.5-6.4-5-4.3 6.6-.6Z" />
          </svg>
          <span
            aria-hidden="true"
            className="absolute right-[10%] top-[18%] h-[clamp(7px,1.3vh,12px)] w-[clamp(7px,1.3vh,12px)] rounded-full border-2 border-white bg-[#7DD3FC]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[12%] left-[14%] h-[clamp(5px,1vh,9px)] w-[clamp(5px,1vh,9px)] rounded-full bg-[#F9A8D4]"
          />

          <div className="relative h-[clamp(170px,40vh,430px)] max-h-full">
            {lastPaint && (
              <span
                key={splashKey}
                aria-hidden="true"
                className="paint-drop"
                style={{
                  backgroundColor: lastPaint.hex,
                  borderColor: lastPaint.border,
                }}
              />
            )}
            <Beaker color={result.hex} totalDrops={totalDrops} name={result.name} />
          </div>
        </div>

        {/* Live result explanation */}
        <div className="relative z-10 mx-[clamp(8px,1.2vw,16px)] mb-[clamp(8px,1.2vh,14px)] flex items-center gap-2.5 rounded-[clamp(14px,2vw,20px)] border-2 border-[#CFEAF6] bg-[#F1FBFF]/95 px-2.5 py-0.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.8)] sm:px-3.5">
          <span className="grid h-[clamp(30px,4.4vh,40px)] w-[clamp(30px,4.4vh,40px)] shrink-0 place-items-center rounded-xl bg-[#FFF3C4] text-[#A16207]">
            <Sparkles className="h-[55%] w-[55%]" aria-hidden="true" />
          </span>
          <p
            key={result.name}
            aria-live="polite"
            className="min-w-0 flex-1 line-clamp-2 text-[clamp(10px,1.6vh,14px)] font-semibold leading-snug text-[#2B4256]"
          >
            {result.description}
          </p>
          <button
            type="button"
            onClick={() =>
              onSpeak(`${result.name}. ${result.description}`, 'warna-result')
            }
            aria-label="Bacakan hasil warna"
            className="grid min-h-[48px] min-w-[48px] shrink-0 cursor-pointer place-items-center rounded-xl border-2 border-[#C9E2F0] bg-white text-[#0E7490] shadow-[0_3px_0_#D5EAF5] transition-[transform,background-color] duration-150 hover:bg-[#F0FAFF] active:translate-y-[2px] active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490]"
          >
            <Volume2 className="h-[clamp(16px,2.4vh,21px)] w-auto" aria-hidden="true" />
          </button>
          </div>
        </section>

        {/* Right sticker: lab flask */}
        <div className="relative hidden min-h-0 items-center justify-center sm:flex sm:w-[clamp(118px,16vw,300px)] sm:shrink-0">
          <LabFlask className="h-[clamp(140px,38vh,350px)] w-auto max-w-full animate-sway-slow drop-shadow-[0_14px_18px_rgba(38,66,96,0.18)]" />
          <svg
            aria-hidden="true"
            className="absolute right-[2%] top-[10%] h-[clamp(12px,2.2vh,22px)] w-auto text-[#34D399] animate-twinkle [animation-delay:0.9s]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1.8l2.6 6.1 6.6.6-5 4.3 1.5 6.4L12 15.9l-5.7 3.3 1.5-6.4-5-4.3 6.6-.6Z" />
          </svg>
          <Cog
            className="absolute bottom-[4%] left-[0%] h-[clamp(28px,6vh,58px)] w-auto animate-gear text-[#7DD3FC] drop-shadow-[0_4px_6px_rgba(38,66,96,0.12)]"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[30%] left-[10%] h-[clamp(8px,1.6vh,15px)] w-[clamp(8px,1.6vh,15px)] rounded-full border-2 border-white bg-[#F9A8D4]"
          />
          <span
            aria-hidden="true"
            className="absolute right-[8%] top-[42%] h-[clamp(6px,1.2vh,11px)] w-[clamp(6px,1.2vh,11px)] rounded-full bg-[#FDE047] shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
          />
        </div>
      </div>

      {/* Paint shelf */}
      <section className="paint-shelf animate-rise-in relative shrink-0 rounded-[clamp(20px,2.6vw,32px)] border-[3px] border-white/95 bg-white/85 px-[clamp(9px,1.5vw,18px)] pb-[clamp(8px,1.2vh,14px)] pt-[clamp(7px,1.1vh,12px)] shadow-[0_20px_44px_-28px_rgba(38,66,96,0.6)] backdrop-blur-sm [animation-delay:160ms]">
        <div className="mb-[clamp(6px,0.9vh,10px)] flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-baseline gap-2">
            <h2 className="truncate font-display text-[clamp(14px,2.1vh,20px)] font-extrabold leading-tight text-[#1E2A4A]">
              Teteskan Cat ke Gelas
            </h2>
            <span className="hidden text-[clamp(9px,1.25vh,11px)] font-bold text-[#4E6478] sm:inline">
              satu tekan = satu tetes
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div
              className="hidden items-center gap-1 lg:flex"
              aria-label={`Misi penemuan warna: ${discovered.length} dari 3 selesai`}
            >
              <span className="text-[10px] font-extrabold text-[#4E6478]">Misi</span>
              {MISSIONS.map((mission) => {
                const done = unlocked || discovered.includes(mission.id);
                return (
                  <span
                    key={mission.id}
                    title={`${mission.label} (${mission.hint})`}
                    className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-extrabold transition-colors ${
                      done
                        ? 'border-[#86EFAC] bg-[#ECFDF5] text-[#047857]'
                        : 'border-[#D7E6F0] bg-[#F7FCFF] text-[#4E6478]'
                    }`}
                  >
                    {done && <Check className="h-3 w-3" aria-hidden="true" />}
                    {mission.label}
                  </span>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 rounded-full border-2 border-[#D7E9F4] bg-[#F7FCFF] py-1 pl-2 pr-2.5">
              <span
                aria-live="polite"
                className="font-display text-[clamp(15px,2.2vh,21px)] font-extrabold leading-none text-[#0E7490]"
              >
                {totalDrops}
                <span className="text-[#5E7488]">/10</span>
              </span>
              <span className="text-[clamp(8px,1.2vh,10px)] font-extrabold text-[#5A7186]">
                tetes
              </span>
              <span className="hidden items-center gap-[3px] sm:flex" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      i < totalDrops
                        ? isFull
                          ? 'bg-[#F59E0B]'
                          : 'bg-[#0E7490]'
                        : 'bg-[#D7E9F4]'
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-[clamp(5px,0.9vw,12px)]">
          {PAINTS.map((paint) => (
            <button
              key={paint.key}
              type="button"
              onClick={() => handleAddDrop(paint)}
              disabled={isFull}
              aria-label={`Tambah satu tetes cat ${paint.label}`}
              className="group relative flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 overflow-hidden rounded-[clamp(14px,1.8vw,22px)] border-2 border-b-[5px] px-1 py-1.5 font-extrabold shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] transition-[transform,filter,opacity] duration-150 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-[3px] active:border-b-2 active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:brightness-100 sm:min-h-[clamp(54px,7vh,78px)] sm:flex-row sm:gap-2 sm:rounded-[clamp(16px,2vw,24px)]"
              style={{
                backgroundColor: paint.hex,
                color: paint.ink,
                borderColor: paint.border,
                borderBottomColor: paint.shade,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-3 h-8 w-8 rounded-full bg-white/15"
              />
              <Droplet
                className="h-[clamp(14px,2.2vh,24px)] w-auto shrink-0 transition-transform duration-150 group-hover:scale-110 group-active:scale-90"
                fill="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-[clamp(10px,1.75vh,18px)] leading-none tracking-tight">
                {paint.label}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
