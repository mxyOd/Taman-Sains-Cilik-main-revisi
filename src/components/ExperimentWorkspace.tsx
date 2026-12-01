import { Beaker, HandHeart } from 'lucide-react';
import { SCIENCE_MODULES } from '../data/modulesData';
import { LabId, LabTab, ProgressState } from '../types/science';
import { ColorLabSim } from './labs/ColorLabSim';
import { FloatSinkSim } from './labs/FloatSinkSim';
import { PlantGrowthSim } from './labs/PlantGrowthSim';
import { WeatherCycleSim } from './labs/WeatherCycleSim';
import { RealWorldPanel } from './RealWorldPanel';

interface ExperimentWorkspaceProps {
  activeLab: LabId;
  activeTab: LabTab;
  onSelectLab: (labId: LabId) => void;
  onSelectTab: (tab: LabTab) => void;
  progress: ProgressState;
  onUnlockSticker: (stickerId: string) => void;
  onToggleRealStep: (labId: LabId, stepId: string) => void;
  isSpeaking: boolean;
  onSpeak: (text: string, id: string) => void;
  onStopSpeech: () => void;
}

export function ExperimentWorkspace({
  activeLab,
  activeTab,
  onSelectLab,
  onSelectTab,
  progress,
  onUnlockSticker,
  onToggleRealStep,
  isSpeaking,
  onSpeak,
  onStopSpeech,
}: ExperimentWorkspaceProps) {
  const currentModule =
    SCIENCE_MODULES.find((m) => m.id === activeLab) ?? SCIENCE_MODULES[0];

  // The colour lab is the flagship play space: give it the whole viewport
  // so children get one big, scroll-free stage on landscape screens.
  if (activeLab === 'warna' && activeTab === 'simulasi') {
    return (
      <ColorLabSim
        module={currentModule}
        unlocked={progress.unlockedStickers.includes(
          currentModule.virtualStickerId
        )}
        onUnlockSticker={() =>
          onUnlockSticker(currentModule.virtualStickerId)
        }
        isSpeaking={isSpeaking}
        onSpeak={onSpeak}
      />
    );
  }

  const handleLabSwitch = (id: LabId) => {
    onStopSpeech();
    onSelectLab(id);
  };

  const handleTabSwitch = (tab: LabTab) => {
    onStopSpeech();
    onSelectTab(tab);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Lab Switcher & Mode Tabs Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-[#E2E8DF]">
        {/* Lab Module Segmented Selector */}
        <div
          role="tablist"
          aria-label="Pilih taman eksperimen"
          className="flex flex-wrap items-center gap-2"
        >
          {SCIENCE_MODULES.map((mod) => {
            const isSelected = mod.id === activeLab;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleLabSwitch(mod.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#1E2923] text-white border-[#1E2923]'
                    : 'bg-white text-[#526158] border-[#E2E8DF] hover:text-[#1E2923] hover:bg-[#F1F5EE]'
                }`}
              >
                {mod.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Mode Toggle: Virtual Sim vs Real-World Play */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5EE] border border-[#E2E8DF] rounded-xl self-start lg:self-auto">
          <button
            type="button"
            onClick={() => handleTabSwitch('simulasi')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'simulasi'
                ? 'bg-white text-[#0284C7] shadow-xs'
                : 'text-[#526158] hover:text-[#1E2923]'
            }`}
          >
            <Beaker className="w-4 h-4" aria-hidden="true" />
            <span>Simulasi Virtual</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabSwitch('coba-nyata')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'coba-nyata'
                ? 'bg-white text-[#059669] shadow-xs'
                : 'text-[#526158] hover:text-[#1E2923]'
            }`}
          >
            <HandHeart className="w-4 h-4" aria-hidden="true" />
            <span>Coba Nyata di Rumah</span>
          </button>
        </div>
      </div>

      {/* Active Workspace Title Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-[#526158]">
            {currentModule.topicTag} · {currentModule.ageRange} · {currentModule.guideName}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2923] mt-1">
            {currentModule.title}
          </h1>
        </div>
      </div>

      {/* Active Content */}
      {activeTab === 'simulasi' ? (
        <>
          {activeLab === 'warna' && (
            <ColorLabSim
              module={currentModule}
              unlocked={progress.unlockedStickers.includes(
                currentModule.virtualStickerId
              )}
              onUnlockSticker={() =>
                onUnlockSticker(currentModule.virtualStickerId)
              }
              isSpeaking={isSpeaking}
              onSpeak={onSpeak}
            />
          )}
          {activeLab === 'apung' && (
            <FloatSinkSim
              module={currentModule}
              unlocked={progress.unlockedStickers.includes(
                currentModule.virtualStickerId
              )}
              onUnlockSticker={() =>
                onUnlockSticker(currentModule.virtualStickerId)
              }
              isSpeaking={isSpeaking}
              onSpeak={onSpeak}
            />
          )}
          {activeLab === 'tanaman' && (
            <PlantGrowthSim
              module={currentModule}
              unlocked={progress.unlockedStickers.includes(
                currentModule.virtualStickerId
              )}
              onUnlockSticker={() =>
                onUnlockSticker(currentModule.virtualStickerId)
              }
              isSpeaking={isSpeaking}
              onSpeak={onSpeak}
            />
          )}
          {activeLab === 'cuaca' && (
            <WeatherCycleSim
              module={currentModule}
              unlocked={progress.unlockedStickers.includes(
                currentModule.virtualStickerId
              )}
              onUnlockSticker={() =>
                onUnlockSticker(currentModule.virtualStickerId)
              }
              isSpeaking={isSpeaking}
              onSpeak={onSpeak}
            />
          )}
        </>
      ) : (
        <RealWorldPanel
          module={currentModule}
          checkedSteps={progress.checkedRealSteps[currentModule.id] ?? []}
          stickerUnlocked={progress.unlockedStickers.includes(
            currentModule.realWorld.stickerId
          )}
          onToggleStep={onToggleRealStep}
          isSpeaking={isSpeaking}
          onSpeak={onSpeak}
        />
      )}
    </section>
  );
}
