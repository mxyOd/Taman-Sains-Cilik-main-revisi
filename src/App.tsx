/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ExperimentWorkspace } from './components/ExperimentWorkspace';
import { HomeView } from './components/HomeView';
import { RealWorldDirectoryView } from './components/RealWorldDirectoryView';
import { StickerBookView } from './components/StickerBookView';
import { StickerToast } from './components/StickerToast';
import { TopBar } from './components/TopBar';
import { useProgress } from './hooks/useProgress';
import { useSpeech } from './hooks/useSpeech';
import { AppView, LabId, LabTab } from './types/science';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('beranda');
  const [activeLab, setActiveLab] = useState<LabId>('warna');
  const [activeTab, setActiveTab] = useState<LabTab>('simulasi');
  const [realWorldLab, setRealWorldLab] = useState<LabId>('warna');

  const {
    progress,
    recentSticker,
    unlockSticker,
    toggleRealStep,
    dismissRecentSticker,
    resetProgress,
  } = useProgress();

  const { speak, stop, isSpeaking } = useSpeech();

  const isColorPlayground =
    activeView === 'eksperimen' && activeLab === 'warna' && activeTab === 'simulasi';

  const handleNavigate = (view: AppView) => {
    stop();
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId: LabId, tab: LabTab = 'simulasi') => {
    stop();
    setActiveLab(labId);
    setActiveTab(tab);
    setActiveView('eksperimen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`app-background flex flex-col bg-[#EAF7FF] text-[#1E2A4A] ${
        isColorPlayground ? 'h-dvh overflow-hidden' : 'min-h-screen'
      }`}
    >
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onStartPlay={() => handleOpenLab(activeLab, 'simulasi')}
        compact={isColorPlayground}
      />

      <main className={isColorPlayground ? 'min-h-0 flex-1' : 'flex-1'}>
        {activeView === 'beranda' && (
          <HomeView
            progress={progress}
            onOpenLab={handleOpenLab}
            onOpenRealWorldDirectory={() => handleNavigate('coba-nyata')}
            onOpenStickerBook={() => handleNavigate('buku-stiker')}
          />
        )}

        {activeView === 'eksperimen' && (
          <ExperimentWorkspace
            activeLab={activeLab}
            activeTab={activeTab}
            onSelectLab={setActiveLab}
            onSelectTab={setActiveTab}
            progress={progress}
            onUnlockSticker={unlockSticker}
            onToggleRealStep={toggleRealStep}
            isSpeaking={isSpeaking}
            onSpeak={speak}
            onStopSpeech={stop}
          />
        )}

        {activeView === 'coba-nyata' && (
          <RealWorldDirectoryView
            selectedLab={realWorldLab}
            onSelectLab={(id) => {
              stop();
              setRealWorldLab(id);
            }}
            onOpenSimulation={(id) => handleOpenLab(id, 'simulasi')}
            progress={progress}
            onToggleRealStep={toggleRealStep}
            isSpeaking={isSpeaking}
            onSpeak={speak}
          />
        )}

        {activeView === 'buku-stiker' && (
          <StickerBookView
            progress={progress}
            onGoToLab={(labId, tab) => handleOpenLab(labId, tab)}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      {!isColorPlayground && (
        <footer className="mt-12 border-t border-[#E2E8DF] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#526158]">
            <p>
              Taman Sains Cilik — Pembelajaran Digital Interaktif Anak Usia Dini
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleNavigate('eksperimen')}
                className="hover:text-[#1E2923] cursor-pointer"
              >
                Taman Eksperimen
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('coba-nyata')}
                className="hover:text-[#1E2923] cursor-pointer"
              >
                Panduan Coba Nyata
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('buku-stiker')}
                className="hover:text-[#1E2923] cursor-pointer"
              >
                Buku Stiker
              </button>
            </div>
          </div>
        </footer>
      )}

      <StickerToast
        sticker={recentSticker}
        onDismiss={dismissRecentSticker}
        onOpenAlbum={() => handleNavigate('buku-stiker')}
      />
    </div>
  );
}
