interface StickerGraphicProps {
  stickerId: string;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function StickerGraphic({
  stickerId,
  unlocked,
  size = 'md',
}: StickerGraphicProps) {
  const dim = size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-24 h-24' : 'w-20 h-20';

  return (
    <div
      className={`${dim} shrink-0 flex items-center justify-center transition-transform duration-200 ${
        unlocked ? 'scale-100' : 'opacity-45 grayscale'
      }`}
    >
      {stickerId === 'stiker-warna-virtual' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3" />
          <path d="M18 46 A22 22 0 0 1 62 46" fill="none" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
          <path d="M24 46 A16 16 0 0 1 56 46" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 46 A10 10 0 0 1 50 46" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <circle cx="24" cy="56" r="4" fill="#E11D48" />
          <circle cx="40" cy="58" r="4" fill="#F59E0B" />
          <circle cx="56" cy="56" r="4" fill="#0284C7" />
        </svg>
      )}
      {stickerId === 'stiker-warna-nyata' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <rect x="16" y="38" width="14" height="20" rx="3" fill="#FCA5A5" stroke="#1E2923" strokeWidth="2" />
          <rect x="50" y="38" width="14" height="20" rx="3" fill="#93C5FD" stroke="#1E2923" strokeWidth="2" />
          <path d="M23 38 C23 20, 57 20, 57 38" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <path d="M23 38 C23 24, 57 24, 57 38" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
      {stickerId === 'stiker-apung-virtual' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <path d="M10 48 Q25 42 40 48 T70 48 L70 64 Q40 72 10 64 Z" fill="#38BDF8" />
          <path d="M24 44 L56 44 L50 53 L30 53 Z" fill="#D97706" stroke="#1E2923" strokeWidth="2" />
          <path d="M40 20 L40 44 L54 34 Z" fill="#FFFFFF" stroke="#1E2923" strokeWidth="2" />
        </svg>
      )}
      {stickerId === 'stiker-apung-nyata' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F0F9FF" stroke="#0EA5E9" strokeWidth="3" />
          <circle cx="38" cy="36" r="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <line x1="48" y1="46" x2="60" y2="58" stroke="#1E2923" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="38" cy="36" rx="6" ry="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        </svg>
      )}
      {stickerId === 'stiker-tanaman-virtual' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
          <line x1="40" y1="36" x2="40" y2="62" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 50 Q26 46 28 38 Q36 38 40 46" fill="#10B981" />
          <path d="M40 48 Q54 44 52 36 Q44 36 40 44" fill="#10B981" />
          <circle cx="40" cy="27" r="12" fill="#FBBF24" />
          <circle cx="40" cy="27" r="6" fill="#78350F" />
        </svg>
      )}
      {stickerId === 'stiker-tanaman-nyata' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
          <path d="M26 32 L54 32 L50 62 L30 62 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
          <rect x="30" y="50" width="20" height="10" rx="2" fill="#E2E8F0" />
          <path d="M40 50 L40 28" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="26" r="5" fill="#34D399" />
          <circle cx="46" cy="26" r="5" fill="#34D399" />
        </svg>
      )}
      {stickerId === 'stiker-cuaca-virtual' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <circle cx="52" cy="26" r="9" fill="#FBBF24" />
          <path d="M22 44 A10 10 0 0 1 32 32 A12 12 0 0 1 54 34 A8 8 0 0 1 56 48 L24 48 A8 8 0 0 1 22 44 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <line x1="29" y1="53" x2="27" y2="60" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <line x1="40" y1="53" x2="38" y2="60" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <line x1="51" y1="53" x2="49" y2="60" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {stickerId === 'stiker-cuaca-nyata' && (
        <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F0F9FF" stroke="#0284C7" strokeWidth="3" />
          <rect x="25" y="24" width="30" height="38" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="21" y="19" width="38" height="7" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <circle cx="34" cy="40" r="3" fill="#0284C7" />
          <circle cx="45" cy="47" r="3" fill="#0284C7" />
          <circle cx="37" cy="53" r="3" fill="#0284C7" />
        </svg>
      )}
    </div>
  );
}
