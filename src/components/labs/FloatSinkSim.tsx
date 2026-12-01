import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { ScienceModule } from '../../types/science';

interface FloatSinkSimProps {
  module: ScienceModule;
  unlocked: boolean;
  onUnlockSticker: () => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
}

interface PondObject {
  id: string;
  name: string;
  floatsFresh: boolean;
  floatsSalt: boolean;
  reasonFresh: string;
  reasonSalt: string;
  color: string;
}

const POND_OBJECTS: PondObject[] = [
  {
    id: 'bebek',
    name: 'Bebek Karet',
    floatsFresh: true,
    floatsSalt: true,
    reasonFresh: 'Bebek karet berisi udara di dalamnya sehingga ringan dan mengapung di air!',
    reasonSalt: 'Bebek karet tetap mengapung gembira di permukaan air garam!',
    color: '#FACC15',
  },
  {
    id: 'batu',
    name: 'Batu Sungai',
    floatsFresh: false,
    floatsSalt: false,
    reasonFresh: 'Batu sangat padat dan berat sehingga langsung tenggelam ke dasar pasir.',
    reasonSalt: 'Batu tetap jauh lebih padat dari air garam sehingga tenggelam ke dasar.',
    color: '#64748B',
  },
  {
    id: 'apel',
    name: 'Apel Merah',
    floatsFresh: true,
    floatsSalt: true,
    reasonFresh: 'Tahukah kamu? Seperempat bagian buah apel adalah udara kecil sehingga apel mengapung!',
    reasonSalt: 'Apel mengapung lebih tinggi lagi di atas air garam!',
    color: '#EF4444',
  },
  {
    id: 'kunci',
    name: 'Kunci Besi',
    floatsFresh: false,
    floatsSalt: false,
    reasonFresh: 'Kunci terbuat dari logam besi yang padat tanpa rongga udara, jadi ia tenggelam.',
    reasonSalt: 'Logam besi terlalu berat untuk ditahan oleh air garam sehingga tetap tenggelam.',
    color: '#94A3B8',
  },
  {
    id: 'perahu',
    name: 'Perahu Kayu',
    floatsFresh: true,
    floatsSalt: true,
    reasonFresh: 'Kayu ringan dan bentuk perahu menampung udara sehingga bisa berlayar di permukaan!',
    reasonSalt: 'Perahu kayu mengapung dengan sangat stabil di atas air garam!',
    color: '#D97706',
  },
  {
    id: 'spons',
    name: 'Spons Mandi',
    floatsFresh: true,
    floatsSalt: true,
    reasonFresh: 'Spons punya banyak lubang udara kecil yang membuatnya ringan dan mengapung di air!',
    reasonSalt: 'Spons tetap mengapung di permukaan air garam!',
    color: '#F472B6',
  },
  {
    id: 'telur',
    name: 'Telur Segar',
    floatsFresh: false,
    floatsSalt: true,
    reasonFresh: 'Di air tawar biasa, telur segar lebih berat dari air sehingga tenggelam ke dasar.',
    reasonSalt: 'Ajaib! Air garam menjadi lebih padat dan kuat mengangkat telur hingga mengapung!',
    color: '#FDE68A',
  },
];

function ObjectSvg({ id }: { id: string }) {
  switch (id) {
    case 'bebek':
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <ellipse cx="30" cy="39" rx="18" ry="12" fill="#FACC15" stroke="#1E2923" strokeWidth="2" />
          <circle cx="38" cy="24" r="10" fill="#FACC15" stroke="#1E2923" strokeWidth="2" />
          <path d="M47 23 L55 26 L47 29 Z" fill="#F97316" stroke="#1E2923" strokeWidth="1.5" />
          <circle cx="41" cy="22" r="2" fill="#1E2923" />
        </svg>
      );
    case 'batu':
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <path
            d="M12 40 Q10 22 28 18 Q46 16 49 34 Q50 46 30 46 Q14 46 12 40 Z"
            fill="#94A3B8"
            stroke="#1E2923"
            strokeWidth="2"
          />
          <circle cx="24" cy="30" r="2.5" fill="#64748B" />
          <circle cx="36" cy="34" r="3" fill="#64748B" />
        </svg>
      );
    case 'apel':
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <path
            d="M30 19 C20 14, 12 24, 14 36 C16 46, 25 50, 30 47 C35 50, 44 46, 46 36 C48 24, 40 14, 30 19 Z"
            fill="#EF4444"
            stroke="#1E2923"
            strokeWidth="2"
          />
          <path d="M30 19 Q31 11 35 10" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 14 Q40 10 42 16 Q36 20 32 14 Z" fill="#10B981" />
        </svg>
      );
    case 'kunci':
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <circle cx="20" cy="30" r="9" fill="#CBD5E1" stroke="#1E2923" strokeWidth="2.5" />
          <circle cx="20" cy="30" r="3.5" fill="#FFFFFF" />
          <path d="M29 30 L49 30 L49 37 M42 30 L42 36" fill="none" stroke="#1E2923" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'perahu':
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <path d="M10 36 L50 36 L43 47 L17 47 Z" fill="#D97706" stroke="#1E2923" strokeWidth="2" />
          <line x1="30" y1="14" x2="30" y2="36" stroke="#1E2923" strokeWidth="2.5" />
          <path d="M30 15 L45 28 L30 33 Z" fill="#FFFFFF" stroke="#1E2923" strokeWidth="2" />
        </svg>
      );
    case 'spons':
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <rect x="12" y="21" width="36" height="22" rx="6" fill="#FDE047" stroke="#1E2923" strokeWidth="2" />
          <circle cx="22" cy="30" r="2.2" fill="#CA8A04" />
          <circle cx="32" cy="35" r="2.6" fill="#CA8A04" />
          <circle cx="39" cy="28" r="2" fill="#CA8A04" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 60 60" className="w-12 h-12" aria-hidden="true">
          <ellipse cx="30" cy="31" rx="13" ry="17" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
        </svg>
      );
  }
}

export function FloatSinkSim({
  module,
  unlocked,
  onUnlockSticker,
  isSpeaking,
  onSpeak,
}: FloatSinkSimProps) {
  const [waterType, setWaterType] = useState<'tawar' | 'garam'>('tawar');
  const [activeObjects, setActiveObjects] = useState<string[]>(['bebek']);
  const [lastTested, setLastTested] = useState<string>('bebek');
  const [testedHistory, setTestedHistory] = useState<string[]>(['bebek']);
  const [triedSalt, setTriedSalt] = useState(false);

  const checkStickerUnlock = (history: string[], usedSalt: boolean) => {
    if (history.length >= 5 && usedSalt) {
      onUnlockSticker();
    }
  };

  const handleToggleWater = (type: 'tawar' | 'garam') => {
    setWaterType(type);
    const nextSalt = triedSalt || type === 'garam';
    if (type === 'garam') {
      setTriedSalt(true);
    }
    checkStickerUnlock(testedHistory, nextSalt);
  };

  const handleDropObject = (id: string) => {
    setLastTested(id);
    setActiveObjects((prev) => (prev.includes(id) ? prev : [...prev.slice(-3), id]));
    const nextHistory = testedHistory.includes(id)
      ? testedHistory
      : [...testedHistory, id];
    setTestedHistory(nextHistory);
    checkStickerUnlock(nextHistory, triedSalt);
  };

  const lastObj = POND_OBJECTS.find((o) => o.id === lastTested) ?? POND_OBJECTS[0];
  const lastFloats =
    waterType === 'tawar' ? lastObj.floatsFresh : lastObj.floatsSalt;
  const lastReason =
    waterType === 'tawar' ? lastObj.reasonFresh : lastObj.reasonSalt;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left/Top Zone: 65% Animated Water Tank */}
      <div className="lg:col-span-7 bg-white border border-[#E2E8DF] rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[480px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526158]">
              Kolam Percobaan · {waterType === 'tawar' ? 'Air Tawar Biasa' : 'Air Garam Asin'}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1E2923] mt-0.5">
              {lastObj.name}: {lastFloats ? 'Mengapung' : 'Tenggelam'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Water Type Segmented Toggle */}
            <div className="flex items-center gap-1 p-1 bg-[#F1F5EE] rounded-xl border border-[#E2E8DF]">
              <button
                type="button"
                onClick={() => handleToggleWater('tawar')}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  waterType === 'tawar'
                    ? 'bg-white text-[#0284C7] shadow-xs'
                    : 'text-[#526158] hover:text-[#1E2923]'
                }`}
              >
                Air Tawar
              </button>
              <button
                type="button"
                onClick={() => handleToggleWater('garam')}
                className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  waterType === 'garam'
                    ? 'bg-white text-[#0284C7] shadow-xs'
                    : 'text-[#526158] hover:text-[#1E2923]'
                }`}
              >
                Air Garam
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveObjects([]);
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E2E8DF] bg-[#FAF8F2] text-xs font-semibold text-[#1E2923] hover:bg-[#F1F5EE] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Angkat Semua</span>
            </button>
          </div>
        </div>

        {/* Interactive Tank Visual */}
        <div className="relative my-5 h-72 sm:h-80 rounded-2xl border-2 border-[#334155] overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#F0F9FF] to-[#BAE6FD]">
          {/* Sky Space above water */}
          <div className="h-[34%] bg-[#FAF8F2]/80 relative flex items-center justify-end px-4">
            <span className="text-xs font-medium text-[#526158]">
              Permukaan Air ({waterType === 'tawar' ? 'Ringan' : 'Lebih Padat karena Garam'})
            </span>
          </div>

          {/* Water body */}
          <div
            className={`h-[66%] relative transition-colors duration-300 ${
              waterType === 'tawar'
                ? 'bg-gradient-to-b from-[#38BDF8]/65 to-[#0284C7]/80'
                : 'bg-gradient-to-b from-[#2DD4BF]/65 to-[#0D9488]/85'
            }`}
          >
            {/* Wave line */}
            <div className="absolute -top-2 left-0 right-0 h-3 bg-[#7DD3FC]/60 rounded-full blur-[1px]" />

            {/* Salt crystals hint when salt water active */}
            {waterType === 'garam' && (
              <div className="absolute inset-0 pointer-events-none opacity-65">
                <span className="absolute top-8 left-[14%] w-1.5 h-1.5 bg-white rounded-xs" />
                <span className="absolute top-16 left-[42%] w-1.5 h-1.5 bg-white rounded-xs" />
                <span className="absolute top-10 left-[72%] w-1.5 h-1.5 bg-white rounded-xs" />
                <span className="absolute top-28 left-[28%] w-1.5 h-1.5 bg-white rounded-xs" />
                <span className="absolute top-24 left-[84%] w-1.5 h-1.5 bg-white rounded-xs" />
              </div>
            )}

            {/* Sandy Floor */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#E7D5AC] border-t border-[#D4BD8A]" />

            {/* Active Dropped Objects */}
            <div className="absolute inset-0">
              {activeObjects.map((objId, index) => {
                const obj = POND_OBJECTS.find((o) => o.id === objId);
                if (!obj) return null;
                const floats =
                  waterType === 'tawar' ? obj.floatsFresh : obj.floatsSalt;
                const leftPct = 14 + index * 21;

                return (
                  <div
                    key={obj.id}
                    style={{
                      left: `${leftPct}%`,
                      top: floats ? '-22px' : 'calc(100% - 76px)',
                      transition: 'top 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className="absolute -translate-x-1/2 flex flex-col items-center"
                  >
                    <div className={floats ? 'animate-bob' : ''}>
                      <ObjectSvg id={obj.id} />
                    </div>
                    <span
                      className={`mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold whitespace-nowrap shadow-xs ${
                        floats
                          ? 'bg-white text-[#059669]'
                          : 'bg-white text-[#DC2626]'
                      }`}
                    >
                      {floats ? (
                        <ArrowUp className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <ArrowDown className="w-3 h-3" aria-hidden="true" />
                      )}
                      {floats ? 'Mengapung' : 'Tenggelam'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Explanation Box */}
        <div className="bg-[#F1F5EE] rounded-2xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm sm:text-base text-[#1E2923] leading-relaxed">
              {lastReason}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSpeak(
                `${lastObj.name} ${lastFloats ? 'mengapung' : 'tenggelam'}. ${lastReason}`,
                'apung-result'
              )
            }
            aria-label="Bacakan hasil pengamatan"
            className="w-11 h-11 rounded-xl bg-white border border-[#E2E8DF] flex items-center justify-center text-[#0284C7] hover:bg-[#FAF8F2] shrink-0 cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Right/Bottom Zone: 35% Control & Story Deck */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        {/* Story Card */}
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
              onClick={() => onSpeak(module.storyPrompt, 'apung-story')}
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

        {/* Object Picker */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-base font-bold text-[#1E2923]">
              Pilih Benda untuk Dicelupkan
            </h3>
            <span className="font-mono-num text-xs font-semibold text-[#526158]">
              {testedHistory.length}/{POND_OBJECTS.length} diuji
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {POND_OBJECTS.map((obj) => {
              const isInTank = activeObjects.includes(obj.id);
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => handleDropObject(obj.id)}
                  className={`flex items-center gap-2.5 p-2.5 min-h-[54px] rounded-2xl border text-left transition-colors cursor-pointer ${
                    isInTank
                      ? 'bg-[#E0F2FE] border-[#7DD3FC] text-[#0C4A6E]'
                      : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#1E2923] hover:bg-[#F1F5EE]'
                  }`}
                >
                  <div className="w-9 h-9 shrink-0 flex items-center justify-center">
                    <ObjectSvg id={obj.id} />
                  </div>
                  <span className="text-sm font-semibold leading-tight">{obj.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mission Card */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-6 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#1E2923]">
              Misi Kapten Kolam
            </h3>
            <span className="font-mono-num text-xs font-semibold text-[#059669]">
              {unlocked ? 'Selesai!' : 'Dalam Proses'}
            </span>
          </div>
          <div
            className={`flex items-center gap-3 p-3 rounded-xl border ${
              unlocked || testedHistory.length >= 5
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158]'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">
              Uji minimal 5 benda berbeda ({Math.min(5, testedHistory.length)}/5)
            </span>
          </div>
          <div
            className={`flex items-center gap-3 p-3 rounded-xl border ${
              unlocked || triedSalt
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FAF8F2] border-[#E2E8DF] text-[#526158]'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">
              Ubah air menjadi Air Garam dan lihat keajaiban Telur!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
