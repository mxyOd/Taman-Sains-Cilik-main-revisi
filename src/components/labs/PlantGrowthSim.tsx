import { CheckCircle2, Droplets, Moon, RotateCcw, Sparkles, Sun, Sunrise, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { ScienceModule } from '../../types/science';

interface PlantGrowthSimProps {
  module: ScienceModule;
  unlocked: boolean;
  onUnlockSticker: () => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
}

type SunLevel = 'malam' | 'pagi' | 'siang';

export function PlantGrowthSim({
  module,
  unlocked,
  onUnlockSticker,
  isSpeaking,
  onSpeak,
}: PlantGrowthSimProps) {
  const [day, setDay] = useState(1);
  const [moisture, setMoisture] = useState(55);
  const [sun, setSun] = useState<SunLevel>('pagi');
  const [waterSplash, setWaterSplash] = useState(false);

  const isThirsty = moisture < 30;
  const isDark = sun === 'malam';
  const isHealthy = !isThirsty && !isDark;

  const stageInfo = (() => {
    if (isThirsty) {
      return {
        label: 'Tanaman Kehausan',
        desc: 'Tanah terlihat kering! Tekan tombol Siram Air agar akar bisa minum dan batang berdiri tegak.',
      };
    }
    if (isDark) {
      return {
        label: 'Sedang Tidur Malam',
        desc: 'Bunga matahari butuh cahaya Matahari Pagi atau Siang untuk membuat makanan agar tumbuh tinggi.',
      };
    }
    if (day <= 2) {
      return {
        label: 'Biji Mulai Bangun',
        desc: 'Air meresap ke dalam tanah dan melunakkan kulit biji. Sebentar lagi akar kecil akan keluar!',
      };
    }
    if (day <= 4) {
      return {
        label: 'Akar & Tunas Kecil',
        desc: 'Akar mulai tumbuh ke bawah mencari air, sementara tunas hijau kecil menyembul ke atas tanah.',
      };
    }
    if (day <= 7) {
      return {
        label: 'Batang & Daun Lebat',
        desc: 'Daun hijau menangkap cahaya matahari dan mengubahnya menjadi energi agar batang makin kokoh.',
      };
    }
    if (day <= 9) {
      return {
        label: 'Kuncup Bunga Muncul',
        desc: 'Lihat di pucuk batang! Kuncup bunga matahari mulai membesar dan bersiap untuk mekar.',
      };
    }
    return {
      label: 'Mekar Sempurna!',
      desc: 'Hebat! Berkat air dan sinar matahari yang cukup, bunga matahari mekar cerah dan mengundang kupu-kupu!',
    };
  })();

  const handleWater = () => {
    setMoisture((prev) => Math.min(100, prev + 25));
    setWaterSplash(true);
    setTimeout(() => setWaterSplash(false), 700);
    if (day === 10 && sun !== 'malam') {
      onUnlockSticker();
    }
  };

  const handleDayChange = (nextDay: number) => {
    // Slightly consume moisture as days advance forward
    if (nextDay > day) {
      setMoisture((prev) => Math.max(15, prev - (nextDay - day) * 5));
    }
    setDay(nextDay);
    if (nextDay === 10 && moisture >= 30 && sun !== 'malam') {
      onUnlockSticker();
    }
  };

  const handleSunChange = (nextSun: SunLevel) => {
    setSun(nextSun);
    if (day === 10 && moisture >= 30 && nextSun !== 'malam') {
      onUnlockSticker();
    }
  };

  const handleReset = () => {
    setDay(1);
    setMoisture(55);
    setSun('pagi');
  };

  const stemHeight = isHealthy ? 25 + day * 12 : Math.max(18, 20 + day * 8);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left/Top Zone: 65% Garden Cross-Section Canvas */}
      <div className="lg:col-span-7 bg-white border border-[#E2E8DF] rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[480px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526158]">
              Kebun Matahari · <span className="font-mono-num">Hari ke-{day}</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1E2923] mt-0.5">
              {stageInfo.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#E2E8DF] bg-[#FAF8F2] text-sm font-semibold text-[#1E2923] hover:bg-[#F1F5EE] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Tanam Ulang</span>
          </button>
        </div>

        {/* Interactive SVG Garden Stage */}
        <div className="my-5 rounded-2xl border border-[#E2E8DF] overflow-hidden relative">
          <svg
            viewBox="0 0 640 340"
            className="w-full h-72 sm:h-80 block"
            aria-label={`Visualisasi pertumbuhan bunga matahari pada hari ke ${day}`}
          >
            {/* Sky Background */}
            <rect
              x="0"
              y="0"
              width="640"
              height="225"
              fill={sun === 'malam' ? '#1E293B' : sun === 'pagi' ? '#E0F2FE' : '#BAE6FD'}
              style={{ transition: 'fill 0.4s ease' }}
            />

            {/* Stars or Sun */}
            {sun === 'malam' ? (
              <g>
                <circle cx="530" cy="60" r="26" fill="#FEF08A" />
                <circle cx="542" cy="54" r="22" fill="#1E293B" />
                <circle cx="110" cy="52" r="3" fill="#FFFFFF" opacity="0.8" />
                <circle cx="210" cy="84" r="2.5" fill="#FFFFFF" opacity="0.7" />
                <circle cx="380" cy="46" r="3" fill="#FFFFFF" opacity="0.9" />
              </g>
            ) : (
              <g>
                <circle
                  cx={sun === 'pagi' ? 120 : 520}
                  cy={sun === 'pagi' ? 76 : 64}
                  r={sun === 'siang' ? 38 : 30}
                  fill="#FBBF24"
                />
                <circle
                  cx={sun === 'pagi' ? 120 : 520}
                  cy={sun === 'pagi' ? 76 : 64}
                  r={sun === 'siang' ? 52 : 42}
                  fill="#FDE68A"
                  opacity="0.35"
                />
              </g>
            )}

            {/* Soil Cross Section */}
            <rect
              x="0"
              y="225"
              width="640"
              height="115"
              fill={isThirsty ? '#9A7B56' : '#5C4033'}
              style={{ transition: 'fill 0.4s ease' }}
            />
            <rect x="0" y="218" width="640" height="12" fill="#4ADE80" opacity={isThirsty ? 0.5 : 0.9} />

            {/* Soil pebbles */}
            <circle cx="140" cy="278" r="5" fill="#473026" opacity="0.6" />
            <circle cx="480" cy="295" r="7" fill="#473026" opacity="0.6" />
            <circle cx="250" cy="312" r="4" fill="#473026" opacity="0.6" />

            {/* Underground Roots */}
            <g stroke="#FDE68A" strokeLinecap="round" fill="none">
              <path
                d={`M320 228 Q318 ${238 + day * 4} 320 ${242 + day * 6}`}
                strokeWidth="3.5"
              />
              {day >= 2 && (
                <>
                  <path d={`M320 245 Q300 ${252 + day * 3} 288 ${256 + day * 4}`} strokeWidth="2.5" />
                  <path d={`M320 248 Q340 ${254 + day * 3} 352 ${260 + day * 4}`} strokeWidth="2.5" />
                </>
              )}
              {day >= 5 && (
                <>
                  <path d="M320 264 Q295 276 276 286" strokeWidth="2" />
                  <path d="M320 268 Q345 278 366 290" strokeWidth="2" />
                </>
              )}
            </g>

            {/* Seed underground */}
            <ellipse cx="320" cy="232" rx="9" ry="6" fill="#D97706" stroke="#78350F" strokeWidth="2" />

            {/* Above-ground Stem & Leaves (from Day 2+) */}
            {day >= 2 && (
              <g
                style={{
                  transform: isThirsty ? 'rotate(10deg)' : 'rotate(0deg)',
                  transformOrigin: '320px 225px',
                  transition: 'transform 0.4s ease',
                }}
              >
                <path
                  d={`M320 225 Q316 ${225 - stemHeight / 2} 320 ${225 - stemHeight}`}
                  fill="none"
                  stroke={isThirsty ? '#84CC16' : '#16A34A'}
                  strokeWidth={day >= 6 ? 7 : 5}
                  strokeLinecap="round"
                />

                {/* First Pair of Leaves (Day 3+) */}
                {day >= 3 && (
                  <>
                    <path
                      d={`M318 ${225 - stemHeight * 0.45} Q286 ${215 - stemHeight * 0.45} 288 ${202 - stemHeight * 0.45} Q306 ${198 - stemHeight * 0.45} 318 ${220 - stemHeight * 0.45}`}
                      fill="#22C55E"
                    />
                    <path
                      d={`M322 ${225 - stemHeight * 0.55} Q354 ${215 - stemHeight * 0.55} 352 ${202 - stemHeight * 0.55} Q334 ${198 - stemHeight * 0.55} 322 ${220 - stemHeight * 0.55}`}
                      fill="#22C55E"
                    />
                  </>
                )}

                {/* Second Pair of Leaves (Day 6+) */}
                {day >= 6 && (
                  <>
                    <path
                      d={`M318 ${225 - stemHeight * 0.78} Q282 ${216 - stemHeight * 0.78} 284 ${202 - stemHeight * 0.78} Q306 ${198 - stemHeight * 0.78} 318 ${220 - stemHeight * 0.78}`}
                      fill="#16A34A"
                    />
                    <path
                      d={`M322 ${225 - stemHeight * 0.82} Q358 ${216 - stemHeight * 0.82} 356 ${202 - stemHeight * 0.82} Q334 ${198 - stemHeight * 0.82} 322 ${220 - stemHeight * 0.82}`}
                      fill="#16A34A"
                    />
                  </>
                )}

                {/* Flower Bud (Day 8–9) */}
                {day >= 8 && day < 10 && (
                  <g transform={`translate(320, ${225 - stemHeight})`}>
                    <circle cx="0" cy="-6" r="11" fill="#FACC15" />
                    <path d="M-11 -4 Q0 8 11 -4 Z" fill="#15803D" />
                  </g>
                )}

                {/* Full Blooming Sunflower (Day 10) */}
                {day === 10 && (
                  <g transform={`translate(320, ${225 - stemHeight})`}>
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                      <ellipse
                        key={deg}
                        cx="0"
                        cy="-24"
                        rx="7"
                        ry="15"
                        fill="#FACC15"
                        stroke="#EAB308"
                        strokeWidth="1"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle cx="0" cy="0" r="16" fill="#78350F" />
                    <circle cx="-5" cy="-3" r="2" fill="#FFFFFF" />
                    <circle cx="5" cy="-3" r="2" fill="#FFFFFF" />
                    <path d="M-5 4 Q0 9 5 4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                  </g>
                )}
              </g>
            )}

            {/* Butterfly when blooming and healthy */}
            {day === 10 && isHealthy && (
              <g transform="translate(405, 86)" className="animate-bob">
                <ellipse cx="-7" cy="0" rx="8" ry="6" fill="#F472B6" />
                <ellipse cx="7" cy="0" rx="8" ry="6" fill="#F472B6" />
                <line x1="0" y1="-6" x2="0" y2="8" stroke="#1E2923" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}

            {/* Animated Water Droplets when watering */}
            {waterSplash && (
              <g fill="#38BDF8">
                <circle cx="295" cy="140" r="4" className="animate-rain" />
                <circle cx="320" cy="125" r="4.5" className="animate-rain" />
                <circle cx="345" cy="148" r="4" className="animate-rain" />
              </g>
            )}
          </svg>
        </div>

        {/* Status Explanation */}
        <div className="bg-[#F1F5EE] rounded-2xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm sm:text-base text-[#1E2923] leading-relaxed">
              {stageInfo.desc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSpeak(`${stageInfo.label}. ${stageInfo.desc}`, 'tanaman-result')}
            aria-label="Bacakan kondisi tanaman"
            className="w-11 h-11 rounded-xl bg-white border border-[#E2E8DF] flex items-center justify-center text-[#0284C7] hover:bg-[#FAF8F2] shrink-0 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Right/Bottom Zone: 35% Garden Controls */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div>
              <p className="text-xs font-medium text-[#526158]">{module.guideRole}</p>
              <h3 className="font-display text-lg font-bold text-[#1E2923]">
                {module.guideName}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSpeak(module.storyPrompt, 'tanaman-story')}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F1F5EE] hover:bg-[#E2E8DF] text-xs font-semibold text-[#1E2923] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 text-[#E11D48]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              )}
              <span>{isSpeaking ? 'Hentikan' : 'Bacakan Cerita'}</span>
            </button>
          </div>
          <p className="text-sm text-[#526158] leading-relaxed">{module.storyPrompt}</p>
        </div>

        {/* Garden Care Controls */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6 space-y-5">
          {/* Day Scrubber */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="day-slider" className="text-sm font-semibold text-[#1E2923]">
                Geser Waktu Pertumbuhan
              </label>
              <span className="font-mono-num text-sm font-bold text-[#059669]">
                Hari ke-{day} / 10
              </span>
            </div>
            <input
              id="day-slider"
              type="range"
              min={1}
              max={10}
              value={day}
              onChange={(e) => handleDayChange(Number(e.target.value))}
              className="w-full accent-[#059669] h-3 cursor-pointer"
            />
          </div>

          {/* Sunlight Selector */}
          <div>
            <p className="text-sm font-semibold text-[#1E2923] mb-2">
              Pilih Cahaya Langit
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'malam' as const, label: 'Malam', Icon: Moon },
                { key: 'pagi' as const, label: 'Pagi Hangat', Icon: Sunrise },
                { key: 'siang' as const, label: 'Siang Cerah', Icon: Sun },
              ].map(({ key, label, Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSunChange(key)}
                  className={`flex flex-col items-center justify-center gap-1 min-h-[54px] px-2 py-2 rounded-2xl border text-xs font-semibold cursor-pointer transition-colors ${
                    sun === key
                      ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                      : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158] hover:text-[#1E2923]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span className="whitespace-nowrap">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Watering Button & Moisture Gauge */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#1E2923]">
                Kelembapan Tanah
              </span>
              <span className="font-mono-num text-xs font-semibold text-[#0284C7]">
                {moisture}% ({isThirsty ? 'Kering' : 'Cukup Air'})
              </span>
            </div>
            <div className="h-3 bg-[#F1F5EE] rounded-full overflow-hidden border border-[#E2E8DF] mb-3">
              <div
                className={`h-full transition-all duration-300 ${
                  isThirsty ? 'bg-[#F59E0B]' : 'bg-[#0284C7]'
                }`}
                style={{ width: `${moisture}%` }}
              />
            </div>
            <button
              type="button"
              onClick={handleWater}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-sm cursor-pointer transition-colors"
            >
              <Droplets className="w-4 h-4" aria-hidden="true" />
              <span>Siram Air ke Tanah (+25%)</span>
            </button>
          </div>
        </div>

        {/* Mission Card */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-display text-base font-bold text-[#1E2923]">
              Misi Sahabat Kebun
            </h3>
            <span className="font-mono-num text-xs font-semibold text-[#059669]">
              {unlocked ? 'Selesai!' : 'Aktif'}
            </span>
          </div>
          <div
            className={`flex items-center gap-3 p-3 rounded-xl border ${
              unlocked
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158]'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">
              Rawat bunga hingga Hari ke-10 dengan air cukup dan cahaya matahari!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
