import { useMemo, useState } from 'react';
import { ArrowLeft, Plus, Search, Trash2, X } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';
import type { Candidate, CandidateStatus, Job, Lang } from '../../types';

interface CandidatesModuleProps {
  lang: Lang;
  candidates: Candidate[];
  jobs: Job[];
  onBack: () => void;
  onAddCandidate: (input: Omit<Candidate, 'id' | 'code' | 'createdAt'>) => void;
  onUpdateCandidate: (id: string, patch: Partial<Candidate>) => void;
  onDeleteCandidate: (id: string) => void;
  onNotify: (message: string) => void;
}

const STATUSES: CandidateStatus[] = ['Available', 'Shortlisted', 'Interview', 'Placed'];

export function CandidatesModule({
  lang,
  candidates,
  jobs,
  onBack,
  onAddCandidate,
  onUpdateCandidate,
  onDeleteCandidate,
  onNotify,
}: CandidatesModuleProps) {
  const t = TRANSLATIONS[lang];
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CandidateStatus>('All');
  const [selectedId, setSelectedId] = useState<string | null>(candidates[0]?.id ?? null);
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [germanLevel, setGermanLevel] = useState<Candidate['germanLevel']>('B2');
  const [yearsExp, setYearsExp] = useState('5');
  const [skillsText, setSkillsText] = useState('');
  const [notes, setNotes] = useState('');
  const [visaReady, setVisaReady] = useState(true);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return candidates.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.fullName.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [candidates, search, statusFilter]);

  const active = selectedId ? candidates.find((c) => c.id === selectedId) ?? null : null;

  const matchedJobs = useMemo(() => {
    if (!active) return [];
    const tokens = active.role.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
    return jobs.filter((job) => {
      if (job.status === 'Filled') return false;
      const hay = `${job.title.EN} ${job.title[lang]} ${job.sector} ${job.summary}`.toLowerCase();
      return tokens.some((tok) => hay.includes(tok)) || active.targetRegions.some((r) => job.location.toLowerCase().includes(r.toLowerCase()));
    }).slice(0, 3);
  }, [active, jobs, lang]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !role.trim()) return;
    onAddCandidate({
      fullName: fullName.trim(),
      role: role.trim(),
      location: location.trim() || 'Sarajevo',
      targetRegions: ['Munich', 'Vienna'],
      languages: ['BHS', 'DE', 'EN'],
      germanLevel,
      yearsExperience: Number(yearsExp) || 3,
      status: 'Available',
      email: email.trim() || 'candidate@talent.example',
      phone: phone.trim() || '—',
      visaReady,
      skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      notes: notes.trim(),
    });
    setFullName('');
    setRole('');
    setLocation('');
    setEmail('');
    setPhone('');
    setSkillsText('');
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
            {t.candidates.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#B9AF9E]">{t.candidates.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.12em] bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.candidates.addCandidate}</span>
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="mt-6 gold-frame-subtle p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3 flex items-center justify-between pb-2 border-b border-[#C9A45C]/20">
            <h2 className="font-display text-base tracking-[0.1em] text-[#E8CF92]">{t.candidates.addCandidate}</h2>
            <button type="button" onClick={() => setShowCreate(false)} className="text-[#B9AF9E] hover:text-[#F4EFE6] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input required value={role} onChange={(e) => setRole(e.target.value)} placeholder="Profession / Role" className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder={t.common.city} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.common.email} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.common.phone} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <div className="grid grid-cols-2 gap-2">
            <select value={germanLevel} onChange={(e) => setGermanLevel(e.target.value as Candidate['germanLevel'])} className="bg-[#090B10] border border-[#C9A45C]/30 px-2.5 py-2.5 text-sm text-[#F4EFE6] outline-none">
              {(['A2', 'B1', 'B2', 'C1', 'Native'] as const).map((lv) => <option key={lv} value={lv}>DE {lv}</option>)}
            </select>
            <input type="number" value={yearsExp} onChange={(e) => setYearsExp(e.target.value)} placeholder={t.common.years} className="bg-[#090B10] border border-[#C9A45C]/30 px-2.5 py-2.5 text-sm font-mono-tabular text-[#F4EFE6] outline-none" />
          </div>
          <input value={skillsText} onChange={(e) => setSkillsText(e.target.value)} placeholder={`${t.candidates.skills} (comma separated)`} className="md:col-span-2 bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <label className="inline-flex items-center gap-2.5 text-xs text-[#CFC5B4] px-2 cursor-pointer">
            <input type="checkbox" checked={visaReady} onChange={(e) => setVisaReady(e.target.checked)} className="accent-[#C9A45C]" />
            <span>{t.candidates.visaReady}</span>
          </label>
          <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.common.notes} className="md:col-span-3 bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <div className="md:col-span-3 flex justify-end gap-3">
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 text-xs border border-[#C9A45C]/30 text-[#CFC5B4] cursor-pointer">{t.common.cancel}</button>
            <button type="submit" className="px-5 py-2 text-xs font-medium bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] cursor-pointer">{t.common.save}</button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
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
          {(['All', ...STATUSES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === st
                  ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#F4DFA8]'
                  : 'border-[#C9A45C]/20 text-[#B9AF9E] hover:text-[#F4EFE6]'
              }`}
            >
              {st === 'All' ? t.common.all : t.candidateStatuses[st]}
            </button>
          ))}
        </div>
      </div>

      {/* Split Directory & Dossier */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-6 items-start">
        <div className="divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/25">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#B9AF9E]">{t.common.noResults}</div>
          ) : (
            filtered.map((cand) => (
              <button
                key={cand.id}
                type="button"
                onClick={() => setSelectedId(cand.id)}
                className={`w-full flex items-start justify-between gap-4 py-5 px-4 text-left transition-colors cursor-pointer ${
                  active?.id === cand.id ? 'bg-[#141722]' : 'hover:bg-[#0F121A]'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-mono-tabular text-xs text-[#C9A45C]">
                    {cand.code} · DE {cand.germanLevel} · {cand.yearsExperience} {t.common.years}
                  </div>
                  <h3 className="mt-1 font-display text-lg text-[#F7F1E5]">{cand.fullName}</h3>
                  <div className="mt-1 text-xs text-[#B9AF9E]">
                    {cand.role} · {cand.location}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs text-[#E8CF92]">{t.candidateStatuses[cand.status]}</div>
                  <div className="mt-1.5 text-[11px] text-[#9C9282]">
                    {cand.visaReady ? t.candidates.visaReady : t.candidates.visaPending}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>

        <aside className="gold-frame-subtle p-6 lg:sticky lg:top-6">
          {!active ? (
            <div className="py-12 text-center text-sm text-[#B9AF9E]">{t.common.noResults}</div>
          ) : (
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono-tabular text-xs text-[#C9A45C]">{active.code}</div>
                  <h2 className="mt-1 font-display text-xl text-[#F7F1E5]">{active.fullName}</h2>
                  <p className="mt-1 text-sm text-[#D6CCB9]">{active.role}</p>
                </div>
                <select
                  value={active.status}
                  onChange={(e) => {
                    onUpdateCandidate(active.id, { status: e.target.value as CandidateStatus });
                    onNotify(t.common.localSyncNote);
                  }}
                  className="bg-[#090B10] border border-[#C9A45C]/35 px-2.5 py-1.5 text-xs text-[#E8CF92] outline-none"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>{t.candidateStatuses[st]}</option>
                  ))}
                </select>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 py-4 border-y border-[#C9A45C]/20 text-xs">
                <div>
                  <div className="text-[#9C9282]">{t.candidates.germanLevel}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">
                    {active.germanLevel} ({active.languages.join(' / ')})
                  </div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.common.experience}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">
                    {active.yearsExperience} {t.common.years}
                  </div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.common.email}</div>
                  <div className="mt-1 text-[#F4EFE6] truncate">{active.email}</div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.common.phone}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">{active.phone}</div>
                </div>
              </div>

              <div className="mt-4 text-xs text-[#C4B9A6]">
                <span className="text-[#C9A45C]">{t.candidates.skills}: </span>
                {active.skills.join(' · ') || '—'}
              </div>

              <div className="mt-3 text-xs text-[#C4B9A6]">
                <span className="text-[#C9A45C]">{t.candidates.targetRegions}: </span>
                {active.targetRegions.join(' · ')}
              </div>

              <div className="mt-4">
                <label className="block text-xs tracking-[0.12em] text-[#C9A45C] mb-1.5">
                  {t.common.notes}
                </label>
                <textarea
                  rows={3}
                  value={active.notes}
                  onChange={(e) => onUpdateCandidate(active.id, { notes: e.target.value })}
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 p-3 text-sm text-[#F4EFE6] outline-none focus:border-[#E8CF92]"
                />
              </div>

              {matchedJobs.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#C9A45C]/20">
                  <h3 className="text-xs tracking-[0.12em] text-[#C9A45C] mb-2">
                    {t.candidates.matchingRoles}
                  </h3>
                  <div className="space-y-2">
                    {matchedJobs.map((job) => (
                      <div key={job.id} className="text-xs text-[#DDD4C2] flex items-center justify-between gap-2">
                        <span className="truncate">{job.title[lang]}</span>
                        <span className="text-[#9C9282] shrink-0">{job.location}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-[#C9A45C]/15 flex justify-end">
                {confirmDeleteId === active.id ? (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-3 py-1.5 text-xs border border-[#C9A45C]/30 text-[#B9AF9E] cursor-pointer">{t.common.cancel}</button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteCandidate(active.id);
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
