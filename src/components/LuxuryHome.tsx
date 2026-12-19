import { ArrowRight } from 'lucide-react';
import { ASSETS, TRANSLATIONS } from '../data/translations';
import type { ActiveView, Lang, PortalDatabase } from '../types';
import { ResilientImage } from './ResilientImage';

interface LuxuryHomeProps {
  lang: Lang;
  db: PortalDatabase;
  onNavigate: (view: ActiveView) => void;
}

interface LuxuryCardConfig {
  id: Exclude<ActiveView, 'home'>;
  index: string;
  kicker: string;
  title: string;
  description: string;
  count: number;
  metricLabel: string;
  image: string;
}

function GoldCornerTicks() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-3 w-3 border-t border-l border-[#E8CF92]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 h-3 w-3 border-t border-r border-[#E8CF92]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-[#E8CF92]/65"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-[#E8CF92]/65"
      />
    </>
  );
}

export function LuxuryHome({ lang, db, onNavigate }: LuxuryHomeProps) {
  const t = TRANSLATIONS[lang];
  const openJobsCount = db.jobs.filter((j) => j.status === 'Open' || j.status === 'Urgent').length;
  const activePipelineCount = db.applications.filter((a) => a.stage !== 'Archived').length;

  const glowOpacity =
    db.settings.globeGlow === 'subtle'
      ? 'opacity-30'
      : db.settings.globeGlow === 'radiant'
        ? 'opacity-70'
        : 'opacity-50';

  const cards: LuxuryCardConfig[] = [
    {
      id: 'jobs',
      index: t.home.cards.jobs.index,
      kicker: t.home.cards.jobs.kicker,
      title: t.home.cards.jobs.title,
      description: t.home.cards.jobs.description,
      count: openJobsCount,
      metricLabel: t.home.cards.jobs.metricLabel,
      image: ASSETS.cardJobs,
    },
    {
      id: 'candidates',
      index: t.home.cards.candidates.index,
      kicker: t.home.cards.candidates.kicker,
      title: t.home.cards.candidates.title,
      description: t.home.cards.candidates.description,
      count: db.candidates.length,
      metricLabel: t.home.cards.candidates.metricLabel,
      image: ASSETS.cardCandidates,
    },
    {
      id: 'employers',
      index: t.home.cards.employers.index,
      kicker: t.home.cards.employers.kicker,
      title: t.home.cards.employers.title,
      description: t.home.cards.employers.description,
      count: db.employers.length,
      metricLabel: t.home.cards.employers.metricLabel,
      image: ASSETS.cardEmployers,
    },
    {
      id: 'vault',
      index: t.home.cards.vault.index,
      kicker: t.home.cards.vault.kicker,
      title: t.home.cards.vault.title,
      description: t.home.cards.vault.description,
      count: activePipelineCount,
      metricLabel: t.home.cards.vault.metricLabel,
      image: ASSETS.cardVault,
    },
  ];

  return (
    <main className="relative min-h-[calc(100vh-84px)] overflow-hidden">
      {/* Subtle obsidian marble ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <ResilientImage
          src={ASSETS.obsidianBg}
          alt=""
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080B]/70 via-[#07080B]/82 to-[#07080B]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-8 pt-6 pb-14 lg:pt-8 lg:pb-16">
        {/* Focal Hero Band: Golden Globe Centerpiece + Crest Headline */}
        <section className="flex flex-col items-center text-center mb-10 lg:mb-12">
          <div className="relative flex items-center justify-center mb-4">
            {/* Soft warm radial aura behind globe */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(217,178,99,0.42)_0%,rgba(166,126,57,0.14)_42%,transparent_72%)] blur-2xl ${glowOpacity}`}
            />
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60">
              <ResilientImage
                src={ASSETS.goldenGlobe}
                alt="Golden European globe centerpiece"
                fallbackLabel="JOBLIBELLE"
                className="h-full w-full object-contain globe-radial-mask mix-blend-screen select-none"
              />
            </div>
          </div>

          <h1
            className="font-display text-[clamp(1.7rem,3.1vw,2.65rem)] font-medium leading-[1.18] tracking-[0.06em] text-[#F7F1E5] max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            {t.home.heroTitle}
          </h1>

          <p className="mt-3 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#C4B9A6]">
            {t.home.heroLead}
          </p>

          {/* Quiet unboxed live database summary */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#C9A45C] font-mono-tabular">
            <span className="text-[#D9B66B]">{db.settings.regionFocus || t.home.regionLine}</span>
            <span aria-hidden="true" className="text-[#C9A45C]/45">·</span>
            <span>
              {openJobsCount} {t.home.summaryJobs}
            </span>
            <span aria-hidden="true" className="text-[#C9A45C]/45">·</span>
            <span>
              {db.candidates.length} {t.home.summaryCandidates}
            </span>
            <span aria-hidden="true" className="text-[#C9A45C]/45">·</span>
            <span>
              {db.employers.length} {t.home.summaryEmployers}
            </span>
          </div>
        </section>

        {/* Fine gold horizontal ornament dividing hero from 2x2 grid */}
        <div className="mx-auto mb-8 flex max-w-3xl items-center gap-4" aria-hidden="true">
          <div className="gold-divider flex-1" />
          <div className="h-1.5 w-1.5 rotate-45 border border-[#E8CF92]/80" />
          <div className="gold-divider flex-1" />
        </div>

        {/* 2x2 Gold-Bordered Luxury Card Grid */}
        <section
          aria-label="JOBLIBELLE core modules"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 max-w-[1060px] mx-auto"
        >
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="gold-frame group flex flex-col text-left overflow-hidden cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#E8CF92]"
            >
              <GoldCornerTicks />

              {db.settings.showCardPhotography && (
                <div className="relative h-36 sm:h-40 w-full overflow-hidden border-b border-[#C9A45C]/25">
                  <ResilientImage
                    src={card.image}
                    alt={card.title}
                    fallbackLabel={card.title}
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F16] via-[#0D0F16]/45 to-transparent" />
                  <div className="absolute bottom-3 left-6 right-6 flex items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-xs tracking-[0.22em] text-[#E8CF92]">
                      {card.index}. {card.kicker}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#E8DFCE]/85">
                      {card.count} {card.metricLabel}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  {!db.settings.showCardPhotography && (
                    <div className="mb-3 flex items-baseline justify-between text-xs font-mono-tabular">
                      <span className="tracking-[0.22em] text-[#E8CF92]">
                        {card.index}. {card.kicker}
                      </span>
                      <span className="text-[#C4B9A6]">
                        {card.count} {card.metricLabel}
                      </span>
                    </div>
                  )}

                  <h2 className="font-display text-xl sm:text-[22px] font-medium tracking-[0.07em] text-[#F7F1E5] group-hover:text-[#F4DFA8] transition-colors">
                    {card.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#B9AF9E] max-w-[46ch]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#C9A45C]/20 flex items-center justify-between">
                  <span className="text-xs tracking-[0.12em] text-[#D8B977] font-medium">
                    {t.home.openModule}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C9A45C] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </section>

        {/* Quiet Footer */}
        <footer className="mt-14 pt-6 border-t border-[#C9A45C]/15 max-w-[1060px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9C9282]">
          <span className="font-display tracking-[0.2em] text-[#C9A45C]/80">JOBLIBELLE · MITROX</span>
          <span className="font-mono-tabular">
            {t.common.syncedAt}: {new Date(db.lastSyncedAt).toLocaleString(lang === 'DE' ? 'de-DE' : lang === 'BHS' ? 'hr-HR' : 'en-GB', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}
          </span>
        </footer>
      </div>
    </main>
  );
}
