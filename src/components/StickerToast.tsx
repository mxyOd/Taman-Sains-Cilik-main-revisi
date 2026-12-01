import { Award, X } from 'lucide-react';
import { StickerItem } from '../types/science';
import { StickerGraphic } from './StickerGraphic';

interface StickerToastProps {
  sticker: StickerItem | null;
  onDismiss: () => void;
  onOpenAlbum: () => void;
}

export function StickerToast({
  sticker,
  onDismiss,
  onOpenAlbum,
}: StickerToastProps) {
  if (!sticker) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] bg-white border border-[#E2E8DF] rounded-2xl shadow-lg p-4 flex items-center gap-4 animate-drop"
    >
      <StickerGraphic stickerId={sticker.id} unlocked={true} size="sm" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
          <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Stiker Baru Terbuka!</span>
        </div>
        <p className="font-display font-bold text-base text-[#1E2923] truncate mt-0.5">
          {sticker.title}
        </p>
        <p className="text-xs text-[#526158] line-clamp-1">{sticker.subtitle}</p>
        <button
          type="button"
          onClick={() => {
            onDismiss();
            onOpenAlbum();
          }}
          className="mt-2 text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
        >
          Lihat di Buku Stiker
        </button>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup pemberitahuan stiker"
        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#526158] hover:bg-[#F1F5EE] hover:text-[#1E2923] shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
