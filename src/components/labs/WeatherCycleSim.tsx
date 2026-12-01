import { CheckCircle2, CloudRain, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ScienceModule } from '../../types/science';

interface WeatherCycleSimProps {
  module: ScienceModule;
  unlocked: boolean;
  onUnlockSticker: () => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
}

export function WeatherCycleSim({
  module,
  unlocked,
  onUnlockSticker,
  isSpeaking,
  onSpeak,
}: WeatherCycleSimProps) {
  const [sunTemp, setSunTemp] = useState(28);
  const [windSpeed, setWindSpeed] = useState<1 | 2 | 3>(2);
  const [skyChill, setSkyChill] = useState<'hangat' | 'sejuk' | 'dingin'>('sejuk');

  const isEvaporating = sunTemp >= 24;
  const hasClouds = isEvaporating && windSpeed >= 1;
  const isRaining = isEvaporating && skyChill === 'dingin';
  const hasRainbow = isRaining && sunTemp >= 26;

  useEffect(() => {
    if (isEvaporating && isRaining && hasRainbow) {
      onUnlockSticker();
    }
  }, [isEvaporating, isRaining, hasRainbow, onUnlockSticker]);

  const weatherNarrative = (() => {
    if (!isEvaporating) {
      return 'Matahari masih terasa sejuk. Naikkan panas matahari minimal 24°C agar air danau menguap naik ke langit!';
    }
    if (skyChill === 'hangat') {
      return 'Uap air naik membentuk awan putih! Sekarang dinginkan Udara Atas agar awan berubah menjadi rintik hujan.';
    }
    if (skyChill === 'sejuk') {
      return 'Awan mulai berkumpul tebal! Ubah Udara Atas menjadi Dingin supaya awan menurunkan hujan menyiram bukit.';
    }
    if (hasRainbow) {
      return 'Luar biasa! Hujan turun menyiram bunga liar, dan sinar matahari menembus rintik hujan menciptakan Pelangi ceria!';
    }
    return 'Hujan turun menyegarkan bukit hijau! Naikkan suhu matahari sedikit lagi di atas 26°C untuk memunculkan Pelangi!';
  })();

  const handleRainbowPreset = () => {
    setSunTemp(32);
    setWindSpeed(2);
    setSkyChill('dingin');
  };

  const handleReset = () => {
    setSunTemp(20);
    setWindSpeed(1);
    setSkyChill('hangat');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left/Top Zone: 65% Interactive Weather Canvas */}
      <div className="lg:col-span-7 bg-white border border-[#E2E8DF] rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[480px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526158]">
              Siklus Air & Cuaca · <span className="font-mono-num">{sunTemp}°C</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1E2923] mt-0.5">
              {hasRainbow
                ? 'Hujan & Pelangi Ceria!'
                : isRaining
                  ? 'Hujan Turun ke Bukit'
                  : isEvaporating
                    ? 'Air Menguap Jadi Awan'
                    : 'Danau Tenang'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRainbowPreset}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <CloudRain className="w-4 h-4" aria-hidden="true" />
              <span>Buat Hujan Pelangi</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Atur ulang cuaca"
              className="w-11 h-11 rounded-xl border border-[#E2E8DF] bg-[#FAF8F2] text-[#1E2923] hover:bg-[#F1F5EE] flex items-center justify-center cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Landscape SVG */}
        <div className="my-5 rounded-2xl border border-[#E2E8DF] overflow-hidden">
          <svg
            viewBox="0 0 640 340"
            className="w-full h-72 sm:h-80 block"
            aria-label="Simulasi siklus air, penguapan danau, awan, hujan, dan pelangi"
          >
            {/* Sky */}
            <rect
              x="0"
              y="0"
              width="640"
              height="340"
              fill={isRaining ? '#CBD5E1' : '#E0F2FE'}
              style={{ transition: 'fill 0.5s ease' }}
            />

            {/* Rainbow when sun + rain */}
            {hasRainbow && (
              <g opacity="0.88">
                <path d="M90 255 A220 200 0 0 1 530 255" fill="none" stroke="#EF4444" strokeWidth="9" />
                <path d="M99 255 A211 191 0 0 1 521 255" fill="none" stroke="#F97316" strokeWidth="9" />
                <path d="M108 255 A202 182 0 0 1 512 255" fill="none" stroke="#FACC15" strokeWidth="9" />
                <path d="M117 255 A193 173 0 0 1 503 255" fill="none" stroke="#22C55E" strokeWidth="9" />
                <path d="M126 255 A184 164 0 0 1 494 255" fill="none" stroke="#3B82F6" strokeWidth="9" />
                <path d="M135 255 A175 155 0 0 1 485 255" fill="none" stroke="#8B5CF6" strokeWidth="9" />
              </g>
            )}

            {/* Sun */}
            <g>
              <circle
                cx="545"
                cy="68"
                r={18 + (sunTemp - 10) * 0.65}
                fill="#FBBF24"
                style={{ transition: 'r 0.3s ease' }}
              />
              <circle
                cx="545"
                cy="68"
                r={28 + (sunTemp - 10) * 0.9}
                fill="#FDE68A"
                opacity={sunTemp >= 25 ? 0.45 : 0.2}
                style={{ transition: 'all 0.3s ease' }}
              />
            </g>

            {/* Distant Hills & Lake */}
            <path d="M0 240 Q150 165 320 235 L320 340 L0 340 Z" fill="#4ADE80" />
            <path d="M260 265 Q460 230 640 260 L640 340 L260 340 Z" fill="#38BDF8" />
            <path d="M0 260 Q140 225 320 275 Q220 340 0 340 Z" fill="#22C55E" />

            {/* Wildflowers blooming when raining */}
            {isRaining && (
              <g>
                <circle cx="70" cy="285" r="6" fill="#F43F5E" />
                <circle cx="115" cy="272" r="5.5" fill="#FACC15" />
                <circle cx="168" cy="296" r="6" fill="#A855F7" />
                <circle cx="215" cy="280" r="5" fill="#F43F5E" />
              </g>
            )}

            {/* Rising Vapor Droplets from Lake */}
            {isEvaporating && (
              <g fill="#FFFFFF" opacity="0.85">
                <circle cx="430" cy="250" r="4.5" className="animate-vapor" />
                <circle cx="495" cy="242" r="5" className="animate-vapor" />
                <circle cx="555" cy="252" r="4" className="animate-vapor" />
                <text x="455" y="218" fontSize="12" fontWeight="700" fill="#0369A1">
                  Penguapan ↑
                </text>
              </g>
            )}

            {/* Cloud Cluster */}
            {hasClouds && (
              <g
                transform={`translate(${windSpeed === 1 ? 300 : windSpeed === 2 ? 150 : 65}, 56)`}
                style={{ transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                <path
                  d="M25 62 A24 24 0 0 1 54 34 A32 32 0 0 1 116 32 A26 26 0 0 1 154 52 A20 20 0 0 1 142 84 L32 84 A20 20 0 0 1 25 62 Z"
                  fill={skyChill === 'dingin' ? '#64748B' : skyChill === 'sejuk' ? '#E2E8F0' : '#FFFFFF'}
                  stroke={skyChill === 'dingin' ? '#475569' : '#94A3B8'}
                  strokeWidth="2.5"
                  style={{ transition: 'fill 0.4s ease' }}
                />

                {/* Raindrops falling from cloud */}
                {isRaining && (
                  <g stroke="#0284C7" strokeWidth="3" strokeLinecap="round">
                    <line x1="48" y1="95" x2="42" y2="112" className="animate-rain" />
                    <line x1="78" y1="102" x2="72" y2="119" className="animate-rain" />
                    <line x1="108" y1="94" x2="102" y2="111" className="animate-rain" />
                    <line x1="135" y1="104" x2="129" y2="121" className="animate-rain" />
                  </g>
                )}
              </g>
            )}
          </svg>
        </div>

        {/* Explanation Footer */}
        <div className="bg-[#F1F5EE] rounded-2xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm sm:text-base text-[#1E2923] leading-relaxed">
              {weatherNarrative}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSpeak(weatherNarrative, 'cuaca-result')}
            aria-label="Bacakan penjelasan cuaca"
            className="w-11 h-11 rounded-xl bg-white border border-[#E2E8DF] flex items-center justify-center text-[#0284C7] hover:bg-[#FAF8F2] shrink-0 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Right/Bottom Zone: 35% Weather Control Deck */}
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
              onClick={() => onSpeak(module.storyPrompt, 'cuaca-story')}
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

        {/* Sliders & Toggles */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="sun-temp" className="text-sm font-semibold text-[#1E2923]">
                1. Panas Matahari
              </label>
              <span className="font-mono-num text-sm font-bold text-[#D97706]">
                {sunTemp}°C
              </span>
            </div>
            <input
              id="sun-temp"
              type="range"
              min={12}
              max={40}
              value={sunTemp}
              onChange={(e) => setSunTemp(Number(e.target.value))}
              className="w-full accent-[#F59E0B] h-3 cursor-pointer"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#1E2923] mb-2">
              2. Tiupan Angin Awan
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: 1 as const, label: 'Pelan' },
                { val: 2 as const, label: 'Sedang' },
                { val: 3 as const, label: 'Kencang' },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() => setWindSpeed(item.val)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                    windSpeed === item.val
                      ? 'bg-[#E0F2FE] border-[#0284C7] text-[#0369A1]'
                      : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#1E2923] mb-2">
              3. Suhu Udara di Langit
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'hangat' as const, label: 'Hangat' },
                { key: 'sejuk' as const, label: 'Sejuk' },
                { key: 'dingin' as const, label: 'Dingin' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSkyChill(item.key)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                    skyChill === item.key
                      ? 'bg-[#F5F3FF] border-[#7C3AED] text-[#6D28D9]'
                      : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cycle Checklist */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#1E2923]">
              Tahapan Siklus Air
            </h3>
            <span className="font-mono-num text-xs font-semibold text-[#059669]">
              {unlocked ? 'Selesai!' : 'Aktif'}
            </span>
          </div>
          {[
            { label: '1. Penguapan air danau', done: isEvaporating },
            { label: '2. Hujan turun ke bukit', done: isRaining },
            { label: '3. Pelangi muncul di langit', done: hasRainbow },
          ].map((step) => (
            <div
              key={step.label}
              className={`flex items-center gap-3 p-2.5 rounded-xl border ${
                unlocked || step.done
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                  : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium">{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
