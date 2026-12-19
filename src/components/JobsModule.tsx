import { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, Plus, Search, Trash2, X } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';
import type {
  Application,
  Employer,
  Job,
  JobStatus,
  Lang,
  WorkModel,
} from '../../types';

interface JobsModuleProps {
  lang: Lang;
  jobs: Job[];
  employers: Employer[];
  onBack: () => void;
  onAddJob: (input: Omit<Job, 'id' | 'code' | 'createdAt' | 'bookmarked'>) => void;
  onUpdateJob: (id: string, patch: Partial<Job>) => void;
  onToggleBookmark: (id: string) => void;
  onDeleteJob: (id: string) => void;
  onSubmitApplication: (input: Omit<Application, 'id' | 'code' | 'createdAt' | 'updatedAt'>) => void;
  onNotify: (message: string) => void;
}

const SECTORS = ['All', 'Healthcare', 'Engineering', 'Construction', 'Technology', 'Logistics'];

export function JobsModule({
  lang,
  jobs,
  employers,
  onBack,
  onAddJob,
  onUpdateJob,
  onToggleBookmark,
  onDeleteJob,
  onSubmitApplication,
  onNotify,
}: JobsModuleProps) {
  const t = TRANSLATIONS[lang];
  const [search, setSearch] = useState('');
  const [sector, setSector] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Application form state
  const [appName, setAppName] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appSalary, setAppSalary] = useState('');
  const [appNotes, setAppNotes] = useState('');
  const [appError, setAppError] = useState('');

  // New job form state
  const [newTitle, setNewTitle] = useState('');
  const [newEmployerId, setNewEmployerId] = useState(employers[0]?.id ?? '');
  const [newLocation, setNewLocation] = useState('');
  const [newCountry, setNewCountry] = useState<Job['country']>('DE');
  const [newSector, setNewSector] = useState('Engineering');
  const [newWorkModel, setNewWorkModel] = useState<WorkModel>('Hybrid');
  const [newSalaryMin, setNewSalaryMin] = useState('65000');
  const [newSalaryMax, setNewSalaryMax] = useState('85000');
  const [newCurrency, setNewCurrency] = useState<'EUR' | 'CHF'>('EUR');
  const [newSummary, setNewSummary] = useState('');
  const [newReqs, setNewReqs] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((job) => {
      if (savedOnly && !job.bookmarked) return false;
      if (sector !== 'All' && job.sector !== sector) return false;
      if (!q) return true;
      return (
        job.title[lang].toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.code.toLowerCase().includes(q)
      );
    });
  }, [jobs, lang, savedOnly, search, sector]);

  const activeJob = selectedJob ? jobs.find((j) => j.id === selectedJob.id) ?? null : null;

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newLocation.trim()) return;
    const employer = employers.find((emp) => emp.id === newEmployerId);
    onAddJob({
      title: {
        DE: newTitle.trim(),
        BHS: newTitle.trim(),
        EN: newTitle.trim(),
      },
      employerId: employer?.id ?? 'custom',
      companyName: employer?.name ?? 'Direct Partner',
      location: newLocation.trim(),
      country: newCountry,
      sector: newSector,
      workModel: newWorkModel,
      contractType: 'Permanent',
      salaryMin: Number(newSalaryMin) || 50000,
      salaryMax: Number(newSalaryMax) || 70000,
      currency: newCurrency,
      languages: ['DE', 'BHS', 'EN'],
      status: 'Open',
      summary: newSummary.trim() || 'Direct placement mandate registered via JOBLIBELLE.',
      requirements: newReqs
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    });
    setNewTitle('');
    setNewLocation('');
    setNewSummary('');
    setNewReqs('');
    setShowCreateForm(false);
    onNotify(t.common.localSyncNote);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;
    if (!appName.trim() || !appEmail.trim() || !appEmail.includes('@')) {
      setAppError(t.common.required);
      return;
    }
    setAppError('');
    onSubmitApplication({
      jobId: activeJob.id,
      jobTitle: activeJob.title[lang],
      companyName: activeJob.companyName,
      candidateName: appName.trim(),
      candidateEmail: appEmail.trim(),
      stage: 'New',
      language: lang,
      salaryExpectation: appSalary.trim() || `${activeJob.salaryMin.toLocaleString()} ${activeJob.currency}`,
      notes: appNotes.trim(),
    });
    setAppName('');
    setAppEmail('');
    setAppSalary('');
    setAppNotes('');
    onNotify(t.jobs.applicationSubmitted);
  };

  return (
    <main className="mx-auto max-w-[1260px] px-5 sm:px-8 py-8 pb-16">
      {/* Module Header */}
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
            {t.jobs.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#B9AF9E]">{t.jobs.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.12em] bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.jobs.addJob}</span>
        </button>
      </div>

      {/* Create Job Inline Drawer */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateJob}
          className="mt-6 gold-frame-subtle p-6 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="md:col-span-3 flex items-center justify-between pb-2 border-b border-[#C9A45C]/20">
            <h2 className="font-display text-base tracking-[0.1em] text-[#E8CF92]">{t.jobs.addJob}</h2>
            <button type="button" onClick={() => setShowCreateForm(false)} className="text-[#B9AF9E] hover:text-[#F4EFE6] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <input
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Role title"
            className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
          />
          <select
            value={newEmployerId}
            onChange={(e) => setNewEmployerId(e.target.value)}
            className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#E8CF92] outline-none"
          >
            {employers.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-[1fr_80px] gap-2">
            <input
              required
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder={t.common.city}
              className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
            />
            <select
              value={newCountry}
              onChange={(e) => setNewCountry(e.target.value as Job['country'])}
              className="bg-[#090B10] border border-[#C9A45C]/30 px-2 py-2.5 text-sm text-[#F4EFE6] outline-none"
            >
              {(['DE', 'AT', 'CH', 'HR', 'BA', 'RS'] as const).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <select
            value={newSector}
            onChange={(e) => setNewSector(e.target.value)}
            className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none"
          >
            {SECTORS.filter((s) => s !== 'All').map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={newWorkModel}
            onChange={(e) => setNewWorkModel(e.target.value as WorkModel)}
            className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none"
          >
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Remote">Remote</option>
          </select>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="number"
              value={newSalaryMin}
              onChange={(e) => setNewSalaryMin(e.target.value)}
              placeholder="Min"
              className="bg-[#090B10] border border-[#C9A45C]/30 px-2.5 py-2.5 text-sm font-mono-tabular text-[#F4EFE6] outline-none"
            />
            <input
              type="number"
              value={newSalaryMax}
              onChange={(e) => setNewSalaryMax(e.target.value)}
              placeholder="Max"
              className="bg-[#090B10] border border-[#C9A45C]/30 px-2.5 py-2.5 text-sm font-mono-tabular text-[#F4EFE6] outline-none"
            />
            <select
              value={newCurrency}
              onChange={(e) => setNewCurrency(e.target.value as 'EUR' | 'CHF')}
              className="bg-[#090B10] border border-[#C9A45C]/30 px-2 py-2.5 text-sm text-[#F4EFE6] outline-none"
            >
              <option value="EUR">EUR</option>
              <option value="CHF">CHF</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={newSummary}
            onChange={(e) => setNewSummary(e.target.value)}
            placeholder="Role summary"
            className="md:col-span-2 bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none"
          />
          <textarea
            rows={2}
            value={newReqs}
            onChange={(e) => setNewReqs(e.target.value)}
            placeholder={`${t.jobs.requirements} (one per line)`}
            className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none"
          />
          <div className="md:col-span-3 flex justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 text-xs tracking-[0.1em] border border-[#C9A45C]/30 text-[#CFC5B4] hover:text-[#F4EFE6] cursor-pointer"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium tracking-[0.1em] bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] cursor-pointer"
            >
              {t.common.save}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter Toolbar */}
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
          {SECTORS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSector(item)}
              className={`px-3 py-1.5 text-xs tracking-[0.06em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sector === item
                  ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F4DFA8]'
                  : 'border-[#C9A45C]/20 text-[#B9AF9E] hover:border-[#C9A45C]/45 hover:text-[#F4EFE6]'
              }`}
            >
              {item === 'All' ? t.common.all : item}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              savedOnly
                ? 'border-[#E8CF92] bg-[#C9A45C] text-[#0A0B0F] font-medium'
                : 'border-[#C9A45C]/25 text-[#C9A45C] hover:border-[#E8CF92]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{t.jobs.savedOnly}</span>
          </button>
        </div>
      </div>

      {/* Main Split: List + Detail Drawer */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.25fr_0.9fr] gap-6 items-start">
        <div className="divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/25">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#B9AF9E]">{t.common.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSector('All');
                  setSavedOnly(false);
                }}
                className="mt-4 px-4 py-2 text-xs border border-[#C9A45C]/40 text-[#E8CF92] cursor-pointer"
              >
                {t.common.resetFilters}
              </button>
            </div>
          ) : (
            filtered.map((job) => {
              const isActive = activeJob?.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`group flex items-start justify-between gap-4 py-5 px-4 transition-colors cursor-pointer ${
                    isActive ? 'bg-[#141722]' : 'hover:bg-[#0F121A]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#C9A45C] font-mono-tabular">
                      <span>{job.code}</span>
                      <span aria-hidden="true" className="text-[#C9A45C]/40">·</span>
                      <span>{job.sector}</span>
                      <span aria-hidden="true" className="text-[#C9A45C]/40">·</span>
                      <span className={job.status === 'Urgent' ? 'text-[#F0B465]' : 'text-[#B9AF9E]'}>
                        {t.jobStatuses[job.status]}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg text-[#F7F1E5] group-hover:text-[#F4DFA8] transition-colors">
                      {job.title[lang]}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B9AF9E]">
                      <span className="text-[#E3D9C7]">{job.companyName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.location}, {job.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.workModel}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(job.id);
                      }}
                      aria-label="Toggle bookmark"
                      className={`p-1.5 transition-colors cursor-pointer ${
                        job.bookmarked ? 'text-[#E8CF92]' : 'text-[#7E7669] hover:text-[#C9A45C]'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={job.bookmarked ? 'currentColor' : 'none'} />
                    </button>
                    <span className="font-mono-tabular text-xs text-[#E8CF92] whitespace-nowrap">
                      {job.salaryMin.toLocaleString()}–{job.salaryMax.toLocaleString()} {job.currency}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Inspection & Application Panel */}
        <aside className="gold-frame-subtle p-6 lg:sticky lg:top-6">
          {!activeJob ? (
            <div className="py-12 text-center text-sm text-[#B9AF9E]">
              {jobs[0] ? (
                <button
                  type="button"
                  onClick={() => setSelectedJob(jobs[0])}
                  className="text-[#E8CF92] underline underline-offset-4 cursor-pointer"
                >
                  {jobs[0].title[lang]}
                </button>
              ) : (
                t.common.noResults
              )}
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono-tabular text-xs text-[#C9A45C]">
                    {activeJob.code} · {activeJob.country} · {activeJob.languages.join(' / ')}
                  </div>
                  <h2 className="mt-1.5 font-display text-xl text-[#F7F1E5] leading-snug">
                    {activeJob.title[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-[#D6CCB9]">{activeJob.companyName}</p>
                </div>

                <select
                  value={activeJob.status}
                  onChange={(e) => onUpdateJob(activeJob.id, { status: e.target.value as JobStatus })}
                  className="bg-[#090B10] border border-[#C9A45C]/35 px-2.5 py-1.5 text-xs text-[#E8CF92] outline-none"
                >
                  {(['Open', 'Urgent', 'Paused', 'Filled'] as JobStatus[]).map((st) => (
                    <option key={st} value={st}>{t.jobStatuses[st]}</option>
                  ))}
                </select>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 py-4 border-y border-[#C9A45C]/20 text-xs">
                <div>
                  <div className="text-[#9C9282]">{t.jobs.salaryRange}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">
                    {activeJob.salaryMin.toLocaleString()}–{activeJob.salaryMax.toLocaleString()} {activeJob.currency}
                  </div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.jobs.workModel}</div>
                  <div className="mt-1 text-[#F4EFE6]">{activeJob.workModel} · {activeJob.contractType}</div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#CFC5B4]">{activeJob.summary}</p>

              {activeJob.requirements.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xs tracking-[0.12em] text-[#C9A45C] mb-2">
                    {t.jobs.requirements}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#C4B9A6]">
                    {activeJob.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#C9A45C]" aria-hidden="true">·</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Direct Application Sync Form */}
              <form onSubmit={handleApply} className="mt-6 pt-5 border-t border-[#C9A45C]/25 space-y-3">
                <h3 className="font-display text-sm tracking-[0.12em] text-[#E8CF92]">
                  {t.jobs.applyNow}
                </h3>
                <input
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder={t.jobs.candidateName}
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-3 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    value={appEmail}
                    onChange={(e) => setAppEmail(e.target.value)}
                    placeholder={t.common.email}
                    className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-3 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
                  />
                  <input
                    value={appSalary}
                    onChange={(e) => setAppSalary(e.target.value)}
                    placeholder={t.jobs.salaryExpectation}
                    className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-3 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  value={appNotes}
                  onChange={(e) => setAppNotes(e.target.value)}
                  placeholder={t.jobs.coverNote}
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 px-3 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
                />
                {appError && <p className="text-xs text-[#F09A8C]">{appError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-medium tracking-[0.14em] bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] transition-colors cursor-pointer"
                >
                  {t.jobs.submitApplication}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-[#C9A45C]/15 flex items-center justify-end">
                {deleteConfirmId === activeJob.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-3 py-1.5 text-xs border border-[#C9A45C]/30 text-[#B9AF9E] cursor-pointer"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteJob(activeJob.id);
                        setSelectedJob(null);
                        setDeleteConfirmId(null);
                      }}
                      className="px-3 py-1.5 text-xs bg-[#8F3A32] text-[#FDECE9] cursor-pointer"
                    >
                      {t.common.confirmDelete}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(activeJob.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#B9AF9E] hover:text-[#F09A8C] transition-colors cursor-pointer"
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
