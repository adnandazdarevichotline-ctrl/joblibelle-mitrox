import { useMemo, useState } from 'react';
import { ArrowLeft, Plus, Search, Trash2, X } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';
import type { Application, ApplicationStage, Job, Lang } from '../../types';

interface VaultModuleProps {
  lang: Lang;
  applications: Application[];
  jobs: Job[];
  onBack: () => void;
  onAddApplication: (input: Omit<Application, 'id' | 'code' | 'createdAt' | 'updatedAt'>) => void;
  onMoveStage: (id: string, stage: ApplicationStage) => void;
  onUpdateApplication: (id: string, patch: Partial<Application>) => void;
  onDeleteApplication: (id: string) => void;
  onNotify: (message: string) => void;
}

const STAGES: ApplicationStage[] = ['New', 'Screening', 'Interview', 'Offer', 'Placed', 'Archived'];

export function VaultModule({
  lang,
  applications,
  jobs,
  onBack,
  onAddApplication,
  onMoveStage,
  onUpdateApplication,
  onDeleteApplication,
  onNotify,
}: VaultModuleProps) {
  const t = TRANSLATIONS[lang];
  const [stageFilter, setStageFilter] = useState<'All' | ApplicationStage>('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(applications[0]?.id ?? null);
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [jobId, setJobId] = useState(jobs[0]?.id ?? '');
  const [salaryExpectation, setSalaryExpectation] = useState('');
  const [interviewDate, setInterviewDate] = useState('');
  const [notes, setNotes] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((a) => {
      if (stageFilter !== 'All' && a.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        a.candidateName.toLowerCase().includes(q) ||
        a.jobTitle.toLowerCase().includes(q) ||
        a.companyName.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q)
      );
    });
  }, [applications, search, stageFilter]);

  const active = selectedId ? applications.find((a) => a.id === selectedId) ?? null : null;

  const counts = useMemo(
    () => ({
      total: applications.filter((a) => a.stage !== 'Archived').length,
      interviews: applications.filter((a) => a.stage === 'Interview').length,
      offers: applications.filter((a) => a.stage === 'Offer').length,
      placed: applications.filter((a) => a.stage === 'Placed').length,
    }),
    [applications]
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim()) return;
    const job = jobs.find((j) => j.id === jobId);
    onAddApplication({
      jobId: job?.id ?? 'direct',
      jobTitle: job?.title[lang] ?? 'Executive Mandate',
      companyName: job?.companyName ?? 'Direct Partner',
      candidateName: candidateName.trim(),
      candidateEmail: candidateEmail.trim() || 'candidate@talent.example',
      stage: 'New',
      language: lang,
      interviewDate: interviewDate || undefined,
      salaryExpectation: salaryExpectation.trim() || '—',
      notes: notes.trim(),
    });
    setCandidateName('');
    setCandidateEmail('');
    setSalaryExpectation('');
    setInterviewDate('');
    setNotes('');
    setShowCreate(false);
    onNotify(t.common.localSyncNote);
  };

  return (
    <main className="mx-auto max-w-[1260px] px-5 sm:px-8 py-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#C9A45C]/25">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#C9A45C] hover:text-[#F4DFA8] mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.header.backHome}</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl tracking-[0.08em] text-[#F7F1E5]">
            {t.vault.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#B9AF9E]">{t.vault.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.12em] bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.vault.newApplication}</span>
        </button>
      </div>

      {/* Live Computed Tabular Summary Row */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-[#C9A45C]/25 divide-y lg:divide-y-0 lg:divide-x divide-[#C9A45C]/20 bg-[#0D1017]/80">
        {[
          { label: t.vault.totalPipeline, val: counts.total },
          { label: t.vault.activeInterviews, val: counts.interviews },
          { label: t.vault.offersOut, val: counts.offers },
          { label: t.vault.placedTotal, val: counts.placed },
        ].map((item) => (
          <div key={item.label} className="px-6 py-4">
            <div className="text-xs text-[#9C9282]">{item.label}</div>
            <div className="mt-1 font-display text-2xl font-mono-tabular text-[#F4DFA8]">
              {item.val}
            </div>
          </div>
        ))}
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="mt-6 gold-frame-subtle p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3 flex items-center justify-between pb-2 border-b border-[#C9A45C]/20">
            <h2 className="font-display text-base tracking-[0.1em] text-[#E8CF92]">{t.vault.newApplication}</h2>
            <button type="button" onClick={() => setShowCreate(false)} className="text-[#B9AF9E] cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
          <input required value={candidateName} onChange={(e) => setCandidateName(e.target.value)} placeholder={t.jobs.candidateName} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input type="email" value={candidateEmail} onChange={(e) => setCandidateEmail(e.target.value)} placeholder={t.common.email} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <select value={jobId} onChange={(e) => setJobId(e.target.value)} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none">
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>{j.title[lang]} — {j.companyName}</option>
            ))}
          </select>
          <input value={salaryExpectation} onChange={(e) => setSalaryExpectation(e.target.value)} placeholder={t.jobs.salaryExpectation} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input type="date" value={interviewDate} onChange={(e) => setInterviewDate(e.target.value)} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm font-mono-tabular text-[#F4EFE6] outline-none" />
          <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.common.notes} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <div className="md:col-span-3 flex justify-end gap-3">
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 text-xs border border-[#C9A45C]/30 text-[#CFC5B4] cursor-pointer">{t.common.cancel}</button>
            <button type="submit" className="px-5 py-2 text-xs font-medium bg-[#C9A45C] text-[#0A0B0F] cursor-pointer">{t.common.save}</button>
          </div>
        </form>
      )}

      {/* Search & Stage Filter */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#C9A45C]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.common.search}
            className="w-full bg-[#0E1016] border border-[#C9A45C]/30 pl-10 pr-4 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(['All', ...STAGES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stageFilter === st
                  ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F4DFA8]'
                  : 'border-[#C9A45C]/20 text-[#B9AF9E] hover:text-[#F4EFE6]'
              }`}
            >
              {st === 'All' ? t.common.all : t.stages[st]}
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Table + Detail Panel */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-6 items-start">
        <div className="divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/25">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#B9AF9E]">{t.common.noResults}</div>
          ) : (
            filtered.map((app) => (
              <div
                key={app.id}
                onClick={() => setSelectedId(app.id)}
                className={`flex items-start justify-between gap-4 py-5 px-4 transition-colors cursor-pointer ${
                  active?.id === app.id ? 'bg-[#141722]' : 'hover:bg-[#0F121A]'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono-tabular text-xs text-[#C9A45C]">
                    {app.code} · {app.language} · {t.stages[app.stage]}
                  </div>
                  <h3 className="mt-1 font-display text-lg text-[#F7F1E5]">{app.candidateName}</h3>
                  <div className="mt-1 text-xs text-[#B9AF9E] truncate">
                    {app.jobTitle} · {app.companyName}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono-tabular text-xs text-[#E8CF92]">{app.salaryExpectation}</div>
                  {app.interviewDate && (
                    <div className="mt-1 font-mono-tabular text-[11px] text-[#9C9282]">{app.interviewDate}</div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <aside className="gold-frame-subtle p-6 lg:sticky lg:top-6">
          {!active ? (
            <div className="py-12 text-center text-sm text-[#B9AF9E]">{t.common.noResults}</div>
          ) : (
            <div>
              <div className="font-mono-tabular text-xs text-[#C9A45C]">{active.code}</div>
              <h2 className="mt-1 font-display text-xl text-[#F7F1E5]">{active.candidateName}</h2>
              <p className="mt-1 text-sm text-[#D6CCB9]">{active.jobTitle}</p>
              <p className="text-xs text-[#9C9282]">{active.companyName}</p>

              <div className="mt-5 py-4 border-y border-[#C9A45C]/20 space-y-3">
                <div>
                  <label className="block text-xs text-[#9C9282] mb-1.5">{t.vault.moveStage}</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {STAGES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          onMoveStage(active.id, st);
                          onNotify(`${active.candidateName} → ${t.stages[st]}`);
                        }}
                        className={`px-2 py-1.5 text-[11px] border transition-colors cursor-pointer ${
                          active.stage === st
                            ? 'border-[#E8CF92] bg-[#C9A45C] text-[#0A0B0F] font-medium'
                            : 'border-[#C9A45C]/25 text-[#CFC5B4] hover:border-[#C9A45C]/60'
                        }`}
                      >
                        {t.stages[st]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-xs text-[#9C9282] mb-1">{t.vault.interviewDate}</label>
                    <input
                      type="date"
                      value={active.interviewDate ?? ''}
                      onChange={(e) => onUpdateApplication(active.id, { interviewDate: e.target.value })}
                      className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-2.5 py-1.5 text-xs font-mono-tabular text-[#F4EFE6] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9C9282] mb-1">{t.jobs.salaryExpectation}</label>
                    <input
                      value={active.salaryExpectation}
                      onChange={(e) => onUpdateApplication(active.id, { salaryExpectation: e.target.value })}
                      className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-2.5 py-1.5 text-xs font-mono-tabular text-[#F4EFE6] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs tracking-[0.12em] text-[#C9A45C] mb-1.5">{t.common.notes}</label>
                <textarea
                  rows={3}
                  value={active.notes}
                  onChange={(e) => onUpdateApplication(active.id, { notes: e.target.value })}
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 p-3 text-sm text-[#F4EFE6] outline-none focus:border-[#E8CF92]"
                />
              </div>

              <div className="mt-5 pt-4 border-t border-[#C9A45C]/15 flex justify-end">
                {confirmDeleteId === active.id ? (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-3 py-1.5 text-xs border border-[#C9A45C]/30 text-[#B9AF9E] cursor-pointer">{t.common.cancel}</button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteApplication(active.id);
                        setSelectedId(null);
                        setConfirmDeleteId(null);
                      }}
                      className="px-3 py-1.5 text-xs bg-[#8F3A32] text-[#FDECE9] cursor-pointer"
                    >
                      {t.common.confirmDelete}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(active.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#B9AF9E] hover:text-[#F09A8C] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.common.delete}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
