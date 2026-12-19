import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { ActiveView, Lang } from '../types';

interface CrestHeaderProps {
  lang: Lang;
  activeView: ActiveView;
  subtitle: string;
  onChangeLang: (lang: Lang) => void;
  onOpenMitrox: () => void;
  onOpenDeky: () => void;
  onGoHome: () => void;
}

function JobLibelleShield({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      className={compact ? 'w-8 h-9 shrink-0' : 'w-11 h-12 shrink-0'}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="jlShieldGold" x1="0" y1="0" x2="64" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E5BA" />
          <stop offset="48%" stopColor="#C9A45C" />
          <stop offset="100%" stopColor="#7D5F2B" />
        </linearGradient>
        <linearGradient id="jlShieldFill" x1="32" y1="4" x2="32" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B1E28" />
          <stop offset="100%" stopColor="#090B10" />
        </linearGradient>
      </defs>
      {/* Outer shield */}
      <path
        d="M32 3L57 12V33C57 49.5 46.2 61.8 32 69C17.8 61.8 7 49.5 7 33V12L32 3Z"
        fill="url(#jlShieldFill)"
        stroke="url(#jlShieldGold)"
        strokeWidth="2.2"
      />
      {/* Inner hairline shield border */}
      <path
        d="M32 8L52 15.3V32.7C52 46.2 43.3 56.5 32 62.6C20.7 56.5 12 46.2 12 32.7V15.3L32 8Z"
        stroke="#C9A45C"
        strokeOpacity="0.48"
        strokeWidth="1"
      />
      {/* Stylized Libelle (dragonfly) crest emblem */}
      <line x1="32" y1="18" x2="32" y2="51" stroke="url(#jlShieldGold)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="18" r="2.6" fill="#F3DFB1" />
      {/* Upper wings */}
      <path
        d="M31.5 26C25.5 20.5 17 19.5 15.5 22.8C14.2 25.8 22.5 29.8 31.5 28.8"
        fill="#C9A45C"
        fillOpacity="0.24"
        stroke="url(#jlShieldGold)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 26C38.5 20.5 47 19.5 48.5 22.8C49.8 25.8 41.5 29.8 32.5 28.8"
        fill="#C9A45C"
        fillOpacity="0.24"
        stroke="url(#jlShieldGold)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Lower wings */}
      <path
        d="M31.5 31.5C26 30.8 19.5 33.2 20 35.8C20.5 38.2 26.8 36.8 31.5 33.5"
        fill="#C9A45C"
        fillOpacity="0.16"
        stroke="url(#jlShieldGold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 31.5C38 30.8 44.5 33.2 44 35.8C43.5 38.2 37.2 36.8 32.5 33.5"
        fill="#C9A45C"
        fillOpacity="0.16"
        stroke="url(#jlShieldGold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Subtle crest crown diamond */}
      <path d="M32 54.5L35 57.5L32 60.5L29 57.5L32 54.5Z" fill="#E8CF92" fillOpacity="0.85" />
    </svg>
  );
}

const LANGUAGES: Lang[] = ['DE', 'BHS', 'EN'];

export function CrestHeader({
  lang,
  activeView,
  subtitle,
  onChangeLang,
  onOpenMitrox,
  onOpenDeky,
  onGoHome,
}: CrestHeaderProps) {
  const t = TRANSLATIONS[lang];

  return (
    <header className="relative z-30 w-full bg-[#07080B]/92 backdrop-blur-md border-b border-[#C9A45C]/30">
      {/* Subtle top metallic hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E8CF92]/60 to-transparent" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-3 lg:py-4">
        {/* Desktop: 3-column symmetric crest banner (Left | Dead-center shield crest | Right non-overlapping controls) */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-8">
          {/* Left Zone: ← MITROX PORTAL */}
          <div className="flex items-center justify-start gap-5 min-w-0">
            <button
              type="button"
              onClick={onOpenMitrox}
              className="group inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.18em] text-[#E6DCC8] hover:text-[#F4DFA8] transition-colors whitespace-nowrap shrink-0 py-2 pr-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C9A45C] transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>{t.header.mitroxPortal}</span>
            </button>

            {activeView !== 'home' && (
              <>
                <span className="h-4 w-px bg-[#C9A45C]/25 shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  onClick={onGoHome}
                  className="text-xs tracking-[0.14em] text-[#B9AF9E] hover:text-[#E8CF92] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
                >
                  {t.header.backHome}
                </button>
              </>
            )}
          </div>

          {/* Center Zone: Shield Emblem + JOBLIBELLE */}
          <button
            type="button"
            onClick={onGoHome}
            className="group flex items-center gap-3.5 px-4 py-1 shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-[#E8CF92]"
            aria-label="JOBLIBELLE Home"
          >
            <JobLibelleShield />
            <div className="flex flex-col items-start text-left">
              <span className="font-display text-[23px] font-semibold leading-none tracking-[0.26em] gold-text-gradient whitespace-nowrap">
                JOBLIBELLE
              </span>
              <span className="mt-1.5 text-[10px] tracking-[0.24em] text-[#B9AF9E]/90 whitespace-nowrap">
                {subtitle}
              </span>
            </div>
          </button>

          {/* Right Zone: Non-overlapping DEKY CONTROL + DE | BHS | EN */}
          <div className="flex items-center justify-end gap-3.5 min-w-0 shrink-0">
            <button
              type="button"
              onClick={onOpenDeky}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] text-[#F1DFB2] border border-[#C9A45C]/45 bg-[#12151E]/90 hover:border-[#E8CF92] hover:bg-[#191D29] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>{t.header.dekyControl}</span>
            </button>

            <span className="h-5 w-px bg-[#C9A45C]/30 shrink-0" aria-hidden="true" />

            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center border border-[#C9A45C]/35 bg-[#0D1017] p-0.5 shrink-0"
            >
              {LANGUAGES.map((code, idx) => {
                const active = lang === code;
                return (
                  <div key={code} className="flex items-center">
                    <button
                      type="button"
                      onClick={() => onChangeLang(code)}
                      aria-pressed={active}
                      className={`px-2.5 py-1.5 text-[11px] font-medium tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#C9A45C] text-[#0A0B0F]'
                          : 'text-[#CFC5B4] hover:text-[#F4E6C1]'
                      }`}
                    >
                      {code}
                    </button>
                    {idx < LANGUAGES.length - 1 && (
                      <span
                        className="h-3 w-px bg-[#C9A45C]/25 mx-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tablet & Mobile: Clean non-overlapping 2-row crest stack */}
        <div className="flex flex-col gap-3 lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onOpenMitrox}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#E6DCC8] hover:text-[#F4DFA8] whitespace-nowrap shrink-0 py-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>{t.header.mitroxPortal}</span>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenDeky}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.12em] text-[#F1DFB2] border border-[#C9A45C]/45 bg-[#12151E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-3 h-3 text-[#C9A45C]" />
                <span className="hidden sm:inline">{t.header.dekyControl}</span>
                <span className="sm:hidden">DEKY</span>
              </button>

              <div
                role="group"
                aria-label="Language selector"
                className="inline-flex items-center border border-[#C9A45C]/35 bg-[#0D1017] p-0.5 shrink-0"
              >
                {LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={lang === code}
                    className={`px-2 py-1 text-[10px] font-medium tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === code ? 'bg-[#C9A45C] text-[#0A0B0F]' : 'text-[#CFC5B4]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="gold-divider" />

          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onGoHome}
              className="flex items-center gap-2.5 py-0.5 cursor-pointer"
              aria-label="JOBLIBELLE Home"
            >
              <JobLibelleShield compact />
              <div className="flex flex-col items-start">
                <span className="font-display text-lg font-semibold leading-none tracking-[0.24em] gold-text-gradient">
                  JOBLIBELLE
                </span>
                <span className="mt-1 text-[9px] tracking-[0.2em] text-[#B9AF9E]/85">
                  {subtitle}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom delicate double hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A45C]/50 to-transparent" />
    </header>
  );
}
