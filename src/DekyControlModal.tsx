import { useRef, useState } from 'react';
import {
  Database,
  Download,
  History,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { ActiveView, Lang, PortalDatabase, PortalSettings } from '../types';

interface DekyControlModalProps {
  lang: Lang;
  db: PortalDatabase;
  storageBytes: number;
  crossTabConnected: boolean;
  onClose: () => void;
  onNavigate: (view: ActiveView) => void;
  onUpdateSettings: (patch: Partial<PortalSettings>) => void;
  onExportJson: () => string;
  onImportJson: (raw: string) => boolean;
  onResetDatabase: () => void;
  onDeleteJob: (id: string) => void;
  onDeleteCandidate: (id: string) => void;
  onDeleteEmployer: (id: string) => void;
  onDeleteApplication: (id: string) => void;
  onNotify: (message: string) => void;
}

type DekyTab = 'overview' | 'records' | 'settings' | 'log';
type RecordKind = 'jobs' | 'candidates' | 'employers' | 'applications';

export function DekyControlModal({
  lang,
  db,
  storageBytes,
  crossTabConnected,
  onClose,
  onNavigate,
  onUpdateSettings,
  onExportJson,
  onImportJson,
  onResetDatabase,
  onDeleteJob,
  onDeleteCandidate,
  onDeleteEmployer,
  onDeleteApplication,
  onNotify,
}: DekyControlModalProps) {
  const t = TRANSLATIONS[lang];
  const [tab, setTab] = useState<DekyTab>('overview');
  const [recordKind, setRecordKind] = useState<RecordKind>('jobs');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const kb = (storageBytes / 1024).toFixed(1);

  const handleDownload = () => {
    const json = onExportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `joblibelle-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(t.common.exportJson);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      setFeedback({
        kind: ok ? 'ok' : 'err',
        text: ok ? t.deky.importSuccess : t.deky.importError,
      });
      if (ok) onNotify(t.deky.importSuccess);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const tabs: { id: DekyTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: t.deky.tabOverview, icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'records', label: t.deky.tabRecords, icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
    { id: 'settings', label: t.deky.tabSettings, icon: <Settings className="w-3.5 h-3.5" /> },
    { id: 'log', label: t.deky.tabLog, icon: <History className="w-3.5 h-3.5" /> },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.deky.title}
    >
      <div
        className="gold-frame w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden bg-[#0C0E14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#C9A45C]/30">
          <div>
            <h2 className="font-display text-xl tracking-[0.14em] gold-text-gradient">
              {t.deky.title}
            </h2>
            <p className="mt-1 text-xs text-[#B9AF9E]">{t.deky.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-1.5 text-[#B9AF9E] hover:text-[#F4DFA8] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-[#C9A45C]/20 overflow-x-auto">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs tracking-[0.1em] border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.id
                  ? 'border-[#E8CF92] text-[#F4DFA8]'
                  : 'border-transparent text-[#9C9282] hover:text-[#F4EFE6]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {feedback && (
            <div
              className={`px-4 py-3 text-xs border ${
                feedback.kind === 'ok'
                  ? 'border-[#C9A45C]/50 bg-[#C9A45C]/10 text-[#F4DFA8]'
                  : 'border-[#8F3A32] bg-[#8F3A32]/20 text-[#FDECE9]'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {tab === 'overview' && (
            <>
              {/* Live counts grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#C9A45C]/25 divide-y sm:divide-y-0 sm:divide-x divide-[#C9A45C]/20">
                {[
                  { label: t.home.cards.jobs.title, count: db.jobs.length, view: 'jobs' as ActiveView },
                  { label: t.home.cards.candidates.title, count: db.candidates.length, view: 'candidates' as ActiveView },
                  { label: t.home.cards.employers.title, count: db.employers.length, view: 'employers' as ActiveView },
                  { label: t.home.cards.vault.title, count: db.applications.length, view: 'vault' as ActiveView },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => {
                      onNavigate(stat.view);
                      onClose();
                    }}
                    className="p-4 text-left hover:bg-[#141722] transition-colors cursor-pointer"
                  >
                    <div className="text-xs text-[#9C9282]">{stat.label}</div>
                    <div className="mt-1 font-display text-2xl font-mono-tabular text-[#F4DFA8]">
                      {stat.count}
                    </div>
                  </button>
                ))}
              </div>

              {/* Sync metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#C9A45C]/20 text-xs">
                <div>
                  <div className="text-[#9C9282]">{t.common.syncedAt}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">
                    {new Date(db.lastSyncedAt).toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.deky.storageLabel}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">{kb} KB</div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.deky.crossTabLabel}</div>
                  <div className="mt-1 text-[#E8CF92]">
                    {crossTabConnected && db.settings.autoCrossTabSync
                      ? t.deky.crossTabActive
                      : t.deky.crossTabLocal}
                  </div>
                </div>
              </div>

              {/* Export / Import */}
              <div className="space-y-3">
                <h3 className="font-display text-sm tracking-[0.12em] text-[#E8CF92]">
                  {t.deky.syncBackupTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[#B9AF9E] max-w-2xl">
                  {t.deky.syncBackupDesc}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.common.exportJson}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-[#C9A45C]/45 text-[#E8CF92] hover:bg-[#191D29] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t.common.importJson}</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Reset */}
              <div className="pt-5 border-t border-[#C9A45C]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xs font-medium tracking-[0.1em] text-[#E6DCC8]">{t.deky.dangerZone}</h3>
                  <p className="mt-1 text-xs text-[#9C9282]">{t.deky.dangerDesc}</p>
                </div>
                {confirmReset ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs border border-[#C9A45C]/30 text-[#B9AF9E] cursor-pointer"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetDatabase();
                        setConfirmReset(false);
                        setFeedback({ kind: 'ok', text: t.deky.resetSuccess });
                        onNotify(t.deky.resetSuccess);
                      }}
                      className="px-3 py-1.5 text-xs bg-[#8F3A32] text-[#FDECE9] cursor-pointer"
                    >
                      {t.common.confirmReset}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-[#C9A45C]/30 text-[#CFC5B4] hover:border-[#E8CF92] hover:text-[#F4EFE6] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.common.resetDemo}</span>
                  </button>
                )}
              </div>
            </>
          )}

          {tab === 'records' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['jobs', `${t.home.cards.jobs.title} (${db.jobs.length})`],
                    ['candidates', `${t.home.cards.candidates.title} (${db.candidates.length})`],
                    ['employers', `${t.home.cards.employers.title} (${db.employers.length})`],
                    ['applications', `${t.home.cards.vault.title} (${db.applications.length})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRecordKind(key)}
                    className={`px-3 py-1.5 text-xs border cursor-pointer ${
                      recordKind === key
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F4DFA8]'
                        : 'border-[#C9A45C]/20 text-[#B9AF9E]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/25">
                {recordKind === 'jobs' &&
                  db.jobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between gap-4 py-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-mono-tabular text-[#C9A45C] mr-2">{job.code}</span>
                        <span className="text-[#F4EFE6]">{job.title[lang]}</span>
                        <span className="text-[#9C9282] ml-2">· {job.companyName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteJob(job.id)}
                        className="p-1 text-[#9C9282] hover:text-[#F09A8C] cursor-pointer"
                        aria-label={t.common.delete}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                {recordKind === 'candidates' &&
                  db.candidates.map((c) => (
                    <div key={c.id} className="flex items-center justify-between gap-4 py-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-mono-tabular text-[#C9A45C] mr-2">{c.code}</span>
                        <span className="text-[#F4EFE6]">{c.fullName}</span>
                        <span className="text-[#9C9282] ml-2">· {c.role}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteCandidate(c.id)}
                        className="p-1 text-[#9C9282] hover:text-[#F09A8C] cursor-pointer"
                        aria-label={t.common.delete}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                {recordKind === 'employers' &&
                  db.employers.map((emp) => (
                    <div key={emp.id} className="flex items-center justify-between gap-4 py-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-mono-tabular text-[#C9A45C] mr-2">{emp.code}</span>
                        <span className="text-[#F4EFE6]">{emp.name}</span>
                        <span className="text-[#9C9282] ml-2">· {emp.city}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteEmployer(emp.id)}
                        className="p-1 text-[#9C9282] hover:text-[#F09A8C] cursor-pointer"
                        aria-label={t.common.delete}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                {recordKind === 'applications' &&
                  db.applications.map((app) => (
                    <div key={app.id} className="flex items-center justify-between gap-4 py-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-mono-tabular text-[#C9A45C] mr-2">{app.code}</span>
                        <span className="text-[#F4EFE6]">{app.candidateName}</span>
                        <span className="text-[#9C9282] ml-2">· {t.stages[app.stage]}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteApplication(app.id)}
                        className="p-1 text-[#9C9282] hover:text-[#F09A8C] cursor-pointer"
                        aria-label={t.common.delete}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-5 max-w-xl">
              <div>
                <label className="block text-xs text-[#C9A45C] mb-1.5">{t.deky.portalSubtitle} ({lang})</label>
                <input
                  value={db.settings.portalTagline[lang]}
                  onChange={(e) =>
                    onUpdateSettings({
                      portalTagline: {
                        ...db.settings.portalTagline,
                        [lang]: e.target.value,
                      },
                    })
                  }
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#E8CF92] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-[#C9A45C] mb-1.5">{t.deky.regionFocus}</label>
                <input
                  value={db.settings.regionFocus}
                  onChange={(e) => onUpdateSettings({ regionFocus: e.target.value })}
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#E8CF92] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-[#C9A45C] mb-2">{t.deky.globeIntensity}</label>
                <div className="flex items-center gap-2">
                  {(['subtle', 'balanced', 'radiant'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => onUpdateSettings({ globeGlow: level })}
                      className={`px-4 py-2 text-xs capitalize border cursor-pointer ${
                        db.settings.globeGlow === level
                          ? 'border-[#E8CF92] bg-[#C9A45C] text-[#0A0B0F] font-medium'
                          : 'border-[#C9A45C]/30 text-[#CFC5B4]'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-3 text-sm text-[#DDD4C2] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={db.settings.showCardPhotography}
                  onChange={(e) => onUpdateSettings({ showCardPhotography: e.target.checked })}
                  className="accent-[#C9A45C]"
                />
                <span>{t.deky.showPhotography}</span>
              </label>

              <label className="flex items-center gap-3 text-sm text-[#DDD4C2] cursor-pointer">
                <input
                  type="checkbox"
                  checked={db.settings.autoCrossTabSync}
                  onChange={(e) => onUpdateSettings({ autoCrossTabSync: e.target.checked })}
                  className="accent-[#C9A45C]"
                />
                <span>{t.deky.crossTabLabel}</span>
              </label>
            </div>
          )}

          {tab === 'log' && (
            <div className="divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/25">
              {db.activityLog.length === 0 ? (
                <p className="py-10 text-center text-xs text-[#9C9282]">{t.common.noResults}</p>
              ) : (
                db.activityLog.map((entry) => (
                  <div key={entry.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 text-xs">
                    <div className="min-w-0">
                      <span className="text-[#C9A45C] mr-2">{entry.area}</span>
                      <span className="text-[#F4EFE6] font-medium">{entry.action}</span>
                      <span className="text-[#B9AF9E] ml-2">· {entry.detail}</span>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#9C9282] shrink-0">
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
