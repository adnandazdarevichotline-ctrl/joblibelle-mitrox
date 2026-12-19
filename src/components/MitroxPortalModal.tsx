import { ArrowRight, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { ActiveView, Lang, PortalDatabase } from '../types';

interface MitroxPortalModalProps {
  lang: Lang;
  db: PortalDatabase;
  activeView: ActiveView;
  onClose: () => void;
  onNavigate: (view: ActiveView) => void;
  onOpenDeky: () => void;
}

export function MitroxPortalModal({
  lang,
  db,
  activeView,
  onClose,
  onNavigate,
  onOpenDeky,
}: MitroxPortalModalProps) {
  const t = TRANSLATIONS[lang];

  const items: { id: ActiveView; index: string; title: string; count: number }[] = [
    { id: 'jobs', index: '01', title: t.home.cards.jobs.title, count: db.jobs.length },
    { id: 'candidates', index: '02', title: t.home.cards.candidates.title, count: db.candidates.length },
    { id: 'employers', index: '03', title: t.home.cards.employers.title, count: db.employers.length },
    { id: 'vault', index: '04', title: t.home.cards.vault.title, count: db.applications.length },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-start bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.mitrox.title}
    >
      <div
        className="w-full max-w-md bg-[#0B0D13] border-r border-[#C9A45C]/40 flex flex-col justify-between p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C9A45C]/25">
            <div>
              <h2 className="font-display text-xl tracking-[0.18em] gold-text-gradient">
                {t.mitrox.title}
              </h2>
              <p className="mt-1.5 text-xs text-[#B9AF9E]">{t.mitrox.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-1 text-[#B9AF9E] hover:text-[#F4DFA8] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                onClose();
              }}
              className="w-full gold-frame p-4 text-left flex items-center justify-between cursor-pointer"
            >
              <div>
                <div className="font-display text-base tracking-[0.2em] text-[#F4DFA8]">
                  JOBLIBELLE
                </div>
                <div className="mt-1 text-xs text-[#B9AF9E]">{t.mitrox.ecosystemNote}</div>
              </div>
              <span className="text-[11px] tracking-[0.14em] text-[#C9A45C]">
                {activeView === 'home' ? t.mitrox.activeBadge : t.mitrox.launchWorkspace}
              </span>
            </button>
          </div>

          <div className="mt-7 divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/20">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className="w-full flex items-center justify-between py-4 text-left group cursor-pointer"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tabular text-xs text-[#C9A45C]">{item.index}.</span>
                  <span className="font-display text-sm tracking-[0.08em] text-[#F4EFE6] group-hover:text-[#F4DFA8] transition-colors">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular text-xs text-[#9C9282]">{item.count}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A45C] transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDeky();
            }}
            className="mt-6 w-full py-2.5 text-xs font-medium tracking-[0.16em] border border-[#C9A45C]/45 text-[#F4DFA8] hover:bg-[#171A24] transition-colors cursor-pointer"
          >
            {t.header.dekyControl}
          </button>
        </div>

        <div className="pt-4 border-t border-[#C9A45C]/15 text-[11px] font-mono-tabular text-[#9C9282]">
          {t.common.syncedAt}: {new Date(db.lastSyncedAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
}
