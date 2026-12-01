import { ArrowRight, CheckCircle2, HandHeart, Play } from 'lucide-react';
import { HERO_IMAGE, SCIENCE_MODULES, STICKERS } from '../data/modulesData';
import { LabId, LabTab, ProgressState } from '../types/science';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  progress: ProgressState;
  onOpenLab: (labId: LabId, tab?: LabTab) => void;
  onOpenRealWorldDirectory: () => void;
  onOpenStickerBook: () => void;
}

const PLAY_CYCLE = [
  {
    step: '01. Dengarkan Cerita',
    desc: 'Sahabat penjelajah menyapa anak lewat cerita singkat yang bisa dibacakan langsung.',
  },
  {
    step: '02. Mainkan Simulasi',
    desc: 'Sentuh, campur warna, celupkan benda, atau atur cuaca dan lihat reaksinya seketika.',
  },
  {
    step: '03. Coba Nyata di Rumah',
    desc: 'Lanjutkan rasa ingin tahu dengan alat dapur sederhana bersama orang tua atau guru.',
  },
  {
    step: '04. Kumpulkan Stiker',
    desc: 'Setiap keberhasilan membuka stiker sains bergambar di Buku Stiker Penjelajah.',
  },
];

export function HomeView({
  progress,
  onOpenLab,
  onOpenRealWorldDirectory,
  onOpenStickerBook,
}: HomeViewProps) {
  const unlockedCount = STICKERS.filter((s) =>
    progress.unlockedStickers.includes(s.id)
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 bg-white border border-[#E2E8DF] rounded-3xl p-7 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#0284C7]">
              PAUD · Taman Kanak-Kanak · Sekolah Dasar Awal
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1E2923] leading-[1.12] text-balance">
              Belajar Sains Sambil Bermain di Taman Cerita Interaktif
            </h1>
            <p className="text-base sm:text-lg text-[#526158] leading-relaxed max-w-xl">
              Ajak anak bereksperimen mencampur warna, menguji benda terapung, merawat bunga matahari, hingga membuat hujan dan pelangi secara virtual maupun nyata di rumah.
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLab('warna', 'simulasi')}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Jelajahi Taman Eksperimen</span>
              </button>

              <button
                type="button"
                onClick={onOpenRealWorldDirectory}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-semibold text-[#1E2923] hover:text-[#0284C7] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lihat Panduan Coba Nyata</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Clean unboxed metadata strip */}
            <div className="pt-4 border-t border-[#E2E8DF] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#526158]">
              <span>4 Simulasi Virtual</span>
              <span aria-hidden="true">·</span>
              <span>4 Misi Bermain Nyata</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenStickerBook}
                className="font-semibold text-[#059669] hover:underline cursor-pointer"
              >
                <span className="font-mono-num">{unlockedCount}/8</span> Stiker Terkumpul
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#E2E8DF] bg-[#F1F5EE] min-h-[300px]">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fallbackTitle="Taman Sains Cilik"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* 4-Column Quick Play Flow Strip */}
      <section aria-label="Cara bermain sambil belajar" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PLAY_CYCLE.map((item) => (
          <div
            key={item.step}
            className="bg-[#F1F5EE] border border-[#E2E8DF] rounded-2xl p-5"
          >
            <h2 className="font-display font-bold text-base text-[#1E2923]">
              {item.step}
            </h2>
            <p className="text-sm text-[#526158] leading-relaxed mt-1.5">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* 4 Science Playgrounds Section */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#059669]">
              Pilih Sudut Eksperimen
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2923] mt-1">
              Empat Taman Bermain Sains Interaktif
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SCIENCE_MODULES.map((mod) => {
            const virtualDone = progress.unlockedStickers.includes(
              mod.virtualStickerId
            );
            const realDone = progress.unlockedStickers.includes(
              mod.realWorld.stickerId
            );

            return (
              <article
                key={mod.id}
                className="bg-white border border-[#E2E8DF] rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ResilientImage
                    src={mod.imageSrc}
                    alt={mod.imageAlt}
                    fallbackTitle={mod.title}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-6 sm:p-7 space-y-3">
                    {/* Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#526158]">
                      <span>{mod.topicTag}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.ageRange}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.guideName}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#1E2923]">
                      {mod.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#526158] leading-relaxed">
                      {mod.storyPrompt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenLab(mod.id, 'simulasi')}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Mainkan Simulasi</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenLab(mod.id, 'coba-nyata')}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF8F2] hover:bg-[#F1F5EE] border border-[#E2E8DF] text-[#1E2923] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <HandHeart className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                      <span>Coba Nyata</span>
                    </button>
                  </div>

                  {(virtualDone || realDone) && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {virtualDone && realDone
                          ? '2 Stiker Terbuka'
                          : '1 Stiker Terbuka'}
                      </span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
