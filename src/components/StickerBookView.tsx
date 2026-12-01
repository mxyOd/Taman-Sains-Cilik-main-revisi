import { Award, Lock, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { STICKERS } from '../data/modulesData';
import { LabId, LabTab, ProgressState } from '../types/science';
import { StickerGraphic } from './StickerGraphic';

interface StickerBookViewProps {
  progress: ProgressState;
  onGoToLab: (labId: LabId, tab: LabTab) => void;
  onResetProgress: () => void;
}

export function StickerBookView({
  progress,
  onGoToLab,
  onResetProgress,
}: StickerBookViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const unlockedCount = STICKERS.filter((s) =>
    progress.unlockedStickers.includes(s.id)
  ).length;
  const pct = Math.round((unlockedCount / STICKERS.length) * 100);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E2E8DF]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#0284C7]">
            Koleksi Pencapaian Penjelajah Cilik
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2923] mt-1">
            Buku Stiker Sains
          </h1>
          <p className="text-base text-[#526158] leading-relaxed mt-2">
            Selesaikan eksperimen virtual dan tantangan Coba Nyata di rumah untuk mengumpulkan ke-8 stiker sains bergambar!
          </p>
        </div>

        <div className="bg-white border border-[#E2E8DF] rounded-2xl p-4 sm:min-w-[260px]">
          <div className="flex items-center justify-between text-sm font-semibold mb-2">
            <span className="text-[#1E2923] inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              Stiker Terkumpul
            </span>
            <span className="font-mono-num text-[#0284C7]">
              {unlockedCount}/{STICKERS.length} ({pct}%)
            </span>
          </div>
          <div className="h-2.5 bg-[#F1F5EE] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#059669] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 8 Sticker Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STICKERS.map((sticker) => {
          const unlocked = progress.unlockedStickers.includes(sticker.id);
          const targetTab: LabTab =
            sticker.kind === 'virtual' ? 'simulasi' : 'coba-nyata';

          return (
            <div
              key={sticker.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between gap-4 transition-colors ${
                unlocked
                  ? 'bg-white border-[#E2E8DF]'
                  : 'bg-[#FAF8F2] border-dashed border-[#CBD5E1]'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <StickerGraphic
                  stickerId={sticker.id}
                  unlocked={unlocked}
                  size="lg"
                />
                <p className="text-xs font-medium text-[#526158] mt-4">
                  {sticker.kind === 'virtual' ? 'Misi Virtual' : 'Misi Coba Nyata'}
                </p>
                <h2 className="font-display text-lg font-bold text-[#1E2923] mt-1">
                  {sticker.title}
                </h2>
                <p className="text-sm text-[#526158] leading-relaxed mt-1.5">
                  {unlocked ? sticker.subtitle : sticker.unlockHint}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onGoToLab(sticker.labId, targetTab)}
                className={`w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  unlocked
                    ? 'bg-[#F1F5EE] text-[#059669] hover:bg-[#E2E8DF]'
                    : 'bg-white border border-[#E2E8DF] text-[#0284C7] hover:bg-[#F1F5EE]'
                }`}
              >
                {!unlocked && <Lock className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{unlocked ? 'Mainkan Lagi' : 'Buka Misi Sekarang'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Reset Progress Controls (with clean inline modal confirmation) */}
      <div className="pt-4 border-t border-[#E2E8DF] flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#526158]">
          Progres stiker tersimpan otomatis di peramban perangkat ini.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#E2E8DF] bg-white text-xs font-semibold text-[#526158] hover:text-[#DC2626] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mulai Ulang Koleksi Stiker</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 bg-white border border-[#E2E8DF] rounded-xl p-2">
            <span className="text-xs font-medium text-[#1E2923] px-2">
              Hapus semua stiker?
            </span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-semibold cursor-pointer"
            >
              Ya, Hapus
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#F1F5EE] text-[#1E2923] text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
