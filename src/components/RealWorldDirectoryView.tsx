import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SCIENCE_MODULES } from '../data/modulesData';
import { LabId, ProgressState } from '../types/science';
import { RealWorldPanel } from './RealWorldPanel';
import { ResilientImage } from './ResilientImage';

interface RealWorldDirectoryViewProps {
  selectedLab: LabId;
  onSelectLab: (labId: LabId) => void;
  onOpenSimulation: (labId: LabId) => void;
  progress: ProgressState;
  onToggleRealStep: (labId: LabId, stepId: string) => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
}

export function RealWorldDirectoryView({
  selectedLab,
  onSelectLab,
  onOpenSimulation,
  progress,
  onToggleRealStep,
  isSpeaking,
  onSpeak,
}: RealWorldDirectoryViewProps) {
  const activeModule =
    SCIENCE_MODULES.find((m) => m.id === selectedLab) ?? SCIENCE_MODULES[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <div className="max-w-3xl">
        <p className="text-xs font-medium text-[#059669]">
          Panduan Orang Tua dan Guru · Pembelajaran Sambil Bermain
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2923] mt-1 text-balance">
          Ayo Lanjutkan Eksperimen ke Dunia Nyata!
        </h1>
        <p className="text-base text-[#526158] leading-relaxed mt-3">
          Setelah anak mencoba simulasi di layar, ajak mereka mempraktikkan konsep yang sama menggunakan barang aman di rumah atau taman bermain kelas.
        </p>
      </div>

      {/* 4 Activity Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SCIENCE_MODULES.map((mod) => {
          const isSelected = mod.id === selectedLab;
          const checkedCount = (progress.checkedRealSteps[mod.id] ?? []).length;
          const totalSteps = mod.realWorld.steps.length;
          const done = progress.unlockedStickers.includes(mod.realWorld.stickerId);

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectLab(mod.id)}
              className={`text-left rounded-3xl overflow-hidden border transition-all cursor-pointer flex flex-col ${
                isSelected
                  ? 'bg-white border-[#059669] ring-2 ring-[#059669]/20'
                  : 'bg-white border-[#E2E8DF] hover:border-[#94A3B8]'
              }`}
            >
              <ResilientImage
                src={mod.imageSrc}
                alt={mod.imageAlt}
                fallbackTitle={mod.realWorld.title}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs text-[#526158]">
                    {mod.realWorld.duration} · {mod.shortTitle}
                  </p>
                  <h2 className="font-display font-bold text-base text-[#1E2923] mt-1">
                    {mod.realWorld.title}
                  </h2>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="font-mono-num text-[#059669] inline-flex items-center gap-1">
                    {done && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                    {checkedCount}/{totalSteps} langkah
                  </span>
                  <span className="text-[#0284C7]">
                    {isSelected ? 'Sedang Dibuka' : 'Pilih'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick link back to matching virtual simulation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E2E8DF]">
        <p className="text-sm text-[#526158]">
          Ingin melihat versi simulasi layarnya terlebih dahulu?
        </p>
        <button
          type="button"
          onClick={() => onOpenSimulation(activeModule.id)}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#E2E8DF] text-sm font-semibold text-[#0284C7] hover:bg-[#F1F5EE] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Buka Simulasi {activeModule.shortTitle}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Selected Activity Details */}
      <RealWorldPanel
        module={activeModule}
        checkedSteps={progress.checkedRealSteps[activeModule.id] ?? []}
        stickerUnlocked={progress.unlockedStickers.includes(
          activeModule.realWorld.stickerId
        )}
        onToggleStep={onToggleRealStep}
        isSpeaking={isSpeaking}
        onSpeak={onSpeak}
      />
    </section>
  );
}
