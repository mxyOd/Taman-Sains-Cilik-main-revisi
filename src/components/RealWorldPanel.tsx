import { Check, CheckCircle2, HelpCircle, ShieldCheck, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { LabId, ScienceModule } from '../types/science';
import { ResilientImage } from './ResilientImage';
import { StickerGraphic } from './StickerGraphic';

interface RealWorldPanelProps {
  module: ScienceModule;
  checkedSteps: string[];
  stickerUnlocked: boolean;
  onToggleStep: (labId: LabId, stepId: string) => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
}

export function RealWorldPanel({
  module,
  checkedSteps,
  stickerUnlocked,
  onToggleStep,
  isSpeaking,
  onSpeak,
}: RealWorldPanelProps) {
  const { realWorld } = module;
  const completedCount = realWorld.steps.filter((s) =>
    checkedSteps.includes(s.id)
  ).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Activity Guide (Left 7 cols) */}
      <div className="lg:col-span-7 bg-white border border-[#E2E8DF] rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#526158]">
              Coba Nyata di Rumah · {realWorld.duration} · {realWorld.companionNote}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2923] mt-1">
              {realWorld.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onSpeak(
                `${realWorld.title}. ${realWorld.whyItHappens}`,
                `real-${module.id}`
              )
            }
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#F1F5EE] hover:bg-[#E2E8DF] text-xs font-semibold text-[#1E2923] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 text-[#E11D48]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
            )}
            <span>{isSpeaking ? 'Hentikan' : 'Bacakan Penjelasan'}</span>
          </button>
        </div>

        {/* Materials Needed */}
        <div>
          <h3 className="font-display text-lg font-bold text-[#1E2923] mb-3">
            Alat dan Bahan Sederhana
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {realWorld.materials.map((mat) => (
              <div
                key={mat.id}
                className="p-3.5 rounded-2xl bg-[#FAF8F2] border border-[#E2E8DF]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-semibold text-sm text-[#1E2923]">{mat.name}</p>
                  <span className="font-mono-num text-xs font-semibold text-[#0284C7] shrink-0">
                    {mat.quantity}
                  </span>
                </div>
                <p className="text-xs text-[#526158] mt-1">{mat.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Play Checklist */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-lg font-bold text-[#1E2923]">
              Langkah Bermain Bersama
            </h3>
            <span className="font-mono-num text-xs font-semibold text-[#059669]">
              {completedCount}/{realWorld.steps.length} langkah selesai
            </span>
          </div>

          <div className="space-y-3">
            {realWorld.steps.map((step, index) => {
              const checked = checkedSteps.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onToggleStep(module.id, step.id)}
                  className={`w-full text-left p-4 rounded-2xl border flex items-start gap-4 transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                      : 'bg-[#FAF8F2] border-[#E2E8DF] hover:bg-[#F1F5EE]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                      checked
                        ? 'bg-[#059669] border-[#059669] text-white'
                        : 'bg-white border-[#CBD5E1] text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-base text-[#1E2923]">
                      {index + 1}. {step.title}
                    </p>
                    <p className="text-sm text-[#526158] leading-relaxed mt-1">
                      {step.instruction}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Why It Happens */}
        <div className="bg-[#F1F5EE] rounded-2xl p-5 flex items-start gap-3.5">
          <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-display font-bold text-base text-[#1E2923]">
              Mengapa Bisa Begitu?
            </p>
            <p className="text-sm text-[#1E2923] leading-relaxed mt-1">
              {realWorld.whyItHappens}
            </p>
          </div>
        </div>
      </div>

      {/* Right Column (5 cols): Visual + Safety + Parent Prompts + Sticker */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-white border border-[#E2E8DF] rounded-3xl overflow-hidden">
          <ResilientImage
            src={module.imageSrc}
            alt={module.imageAlt}
            fallbackTitle={module.title}
            className="w-full aspect-[4/3] object-cover"
          />
          <div className="p-5 flex items-center gap-4 border-t border-[#E2E8DF]">
            <StickerGraphic
              stickerId={realWorld.stickerId}
              unlocked={stickerUnlocked}
              size="sm"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {stickerUnlocked
                    ? 'Stiker Coba Nyata Sudah Terbuka!'
                    : 'Centang semua langkah untuk stiker'}
                </span>
              </div>
              <p className="font-display font-bold text-base text-[#1E2923] mt-0.5">
                Hadiah Stiker Praktik Nyata
              </p>
            </div>
          </div>
        </div>

        {/* Safety Tip */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-5 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display font-bold text-sm text-[#1E2923]">
              Tips Aman Bermain
            </h3>
            <p className="text-sm text-[#526158] leading-relaxed mt-1">
              {realWorld.safetyTip}
            </p>
          </div>
        </div>

        {/* Parent & Teacher Curiosity Prompts */}
        <div className="bg-white border border-[#E2E8DF] rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
            <h3 className="font-display font-bold text-base text-[#1E2923]">
              Pertanyaan Pemantik untuk Anak
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-[#526158] leading-relaxed">
            {realWorld.parentQuestions.map((q) => (
              <li key={q} className="p-3 rounded-xl bg-[#FAF8F2] border border-[#E2E8DF]">
                “{q}”
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
