import { useMemo, useState } from 'react';
import { ArrowLeft, Plus, Search, Trash2, X } from 'lucide-react';
import { TRANSLATIONS } from '../../data/translations';
import type { Employer, Job, Lang, PartnerTier } from '../../types';

interface EmployersModuleProps {
  lang: Lang;
  employers: Employer[];
  jobs: Job[];
  onBack: () => void;
  onAddEmployer: (input: Omit<Employer, 'id' | 'code' | 'createdAt'>) => void;
  onUpdateEmployer: (id: string, patch: Partial<Employer>) => void;
  onDeleteEmployer: (id: string) => void;
  onNavigateJobs: () => void;
  onNotify: (message: string) => void;
}

export function EmployersModule({
  lang,
  employers,
  jobs,
  onBack,
  onAddEmployer,
  onUpdateEmployer,
  onDeleteEmployer,
  onNavigateJobs,
  onNotify,
}: EmployersModuleProps) {
  const t = TRANSLATIONS[lang];
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(employers[0]?.id ?? null);
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [sector, setSector] = useState('Engineering');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState<Employer['country']>('DE');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [tier, setTier] = useState<PartnerTier>('Verified');
  const [relocationSupport, setRelocationSupport] = useState(true);
  const [notes, setNotes] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employers.filter((e) => {
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.sector.toLowerCase().includes(q) ||
        e.contactName.toLowerCase().includes(q)
      );
    });
  }, [employers, search]);

  const active = selectedId ? employers.find((e) => e.id === selectedId) ?? null : null;
  const linkedJobs = active ? jobs.filter((j) => j.employerId === active.id) : [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim()) return;
    onAddEmployer({
      name: name.trim(),
      sector,
      city: city.trim(),
      country,
      contactName: contactName.trim() || 'HR Team',
      contactEmail: contactEmail.trim() || 'partner@company.example',
      tier,
      relocationSupport,
      website: '',
      notes: notes.trim(),
    });
    setName('');
    setCity('');
    setContactName('');
    setContactEmail('');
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
            {t.employers.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#B9AF9E]">{t.employers.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.12em] bg-[#C9A45C] text-[#0A0B0F] hover:bg-[#DFBD73] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.employers.addEmployer}</span>
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="mt-6 gold-frame-subtle p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-3 flex items-center justify-between pb-2 border-b border-[#C9A45C]/20">
            <h2 className="font-display text-base tracking-[0.1em] text-[#E8CF92]">{t.employers.addEmployer}</h2>
            <button type="button" onClick={() => setShowCreate(false)} className="text-[#B9AF9E] cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Company name" className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input value={sector} onChange={(e) => setSector(e.target.value)} placeholder={t.common.sector} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none" />
          <div className="grid grid-cols-[1fr_80px] gap-2">
            <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder={t.common.city} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
            <select value={country} onChange={(e) => setCountry(e.target.value as Employer['country'])} className="bg-[#090B10] border border-[#C9A45C]/30 px-2 py-2.5 text-sm text-[#F4EFE6] outline-none">
              {(['DE', 'AT', 'CH', 'HR', 'BA', 'RS'] as const).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <input value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder={t.employers.contactPerson} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder={t.common.email} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <select value={tier} onChange={(e) => setTier(e.target.value as PartnerTier)} className="bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none">
            <option value="Strategic">Strategic</option>
            <option value="Preferred">Preferred</option>
            <option value="Verified">Verified</option>
          </select>
          <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.common.notes} className="md:col-span-2 bg-[#090B10] border border-[#C9A45C]/30 px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] outline-none" />
          <label className="inline-flex items-center gap-2.5 text-xs text-[#CFC5B4] px-2 cursor-pointer">
            <input type="checkbox" checked={relocationSupport} onChange={(e) => setRelocationSupport(e.target.checked)} className="accent-[#C9A45C]" />
            <span>{t.employers.relocationProvided}</span>
          </label>
          <div className="md:col-span-3 flex justify-end gap-3">
            <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 text-xs border border-[#C9A45C]/30 text-[#CFC5B4] cursor-pointer">{t.common.cancel}</button>
            <button type="submit" className="px-5 py-2 text-xs font-medium bg-[#C9A45C] text-[#0A0B0F] cursor-pointer">{t.common.save}</button>
          </div>
        </form>
      )}

      <div className="mt-6 max-w-md relative">
        <Search className="w-4 h-4 text-[#C9A45C]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.common.search}
          className="w-full bg-[#0E1016] border border-[#C9A45C]/30 pl-10 pr-4 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7669] focus:border-[#E8CF92] outline-none"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-6 items-start">
        <div className="divide-y divide-[#C9A45C]/18 border-y border-[#C9A45C]/25">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#B9AF9E]">{t.common.noResults}</div>
          ) : (
            filtered.map((emp) => {
              const roleCount = jobs.filter((j) => j.employerId === emp.id && j.status !== 'Filled').length;
              return (
                <button
                  key={emp.id}
                  type="button"
                  onClick={() => setSelectedId(emp.id)}
                  className={`w-full flex items-start justify-between gap-4 py-5 px-4 text-left transition-colors cursor-pointer ${
                    active?.id === emp.id ? 'bg-[#141722]' : 'hover:bg-[#0F121A]'
                  }`}
                >
                  <div>
                    <div className="font-mono-tabular text-xs text-[#C9A45C]">
                      {emp.code} · {emp.tier} · {emp.country}
                    </div>
                    <h3 className="mt-1 font-display text-lg text-[#F7F1E5]">{emp.name}</h3>
                    <div className="mt-1 text-xs text-[#B9AF9E]">
                      {emp.sector} · {emp.city} · {emp.contactName}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono-tabular text-sm text-[#E8CF92]">{roleCount}</div>
                    <div className="text-[11px] text-[#9C9282]">{t.employers.activeRoles}</div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <aside className="gold-frame-subtle p-6 lg:sticky lg:top-6">
          {!active ? (
            <div className="py-12 text-center text-sm text-[#B9AF9E]">{t.common.noResults}</div>
          ) : (
            <div>
              <div className="font-mono-tabular text-xs text-[#C9A45C]">
                {active.code} · {active.tier}
              </div>
              <h2 className="mt-1 font-display text-xl text-[#F7F1E5]">{active.name}</h2>
              <p className="mt-1 text-sm text-[#B9AF9E]">{active.sector} · {active.city}, {active.country}</p>

              <div className="mt-5 grid grid-cols-2 gap-3 py-4 border-y border-[#C9A45C]/20 text-xs">
                <div>
                  <div className="text-[#9C9282]">{t.employers.contactPerson}</div>
                  <div className="mt-1 text-[#F4EFE6]">{active.contactName}</div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.common.email}</div>
                  <div className="mt-1 text-[#F4EFE6] truncate">{active.contactEmail}</div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.employers.relocationProvided}</div>
                  <div className="mt-1 text-[#E8CF92]">{active.relocationSupport ? 'Yes' : 'No'}</div>
                </div>
                <div>
                  <div className="text-[#9C9282]">{t.employers.activeRoles}</div>
                  <div className="mt-1 font-mono-tabular text-[#F4EFE6]">{linkedJobs.length}</div>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs tracking-[0.12em] text-[#C9A45C] mb-1.5">
                  {t.common.notes}
                </label>
                <textarea
                  rows={3}
                  value={active.notes}
                  onChange={(e) => onUpdateEmployer(active.id, { notes: e.target.value })}
                  className="w-full bg-[#090B10] border border-[#C9A45C]/30 p-3 text-sm text-[#F4EFE6] outline-none focus:border-[#E8CF92]"
                />
              </div>

              <div className="mt-5 pt-4 border-t border-[#C9A45C]/20">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs tracking-[0.12em] text-[#C9A45C]">{t.employers.activeRoles}</h3>
                  <button
                    type="button"
                    onClick={onNavigateJobs}
                    className="text-xs text-[#E8CF92] hover:underline cursor-pointer"
                  >
                    {t.employers.postRoleForPartner} →
                  </button>
                </div>
                {linkedJobs.length === 0 ? (
                  <p className="text-xs text-[#9C9282]">{t.common.noResults}</p>
                ) : (
                  <div className="space-y-2">
                    {linkedJobs.map((job) => (
                      <div key={job.id} className="flex items-center justify-between text-xs text-[#DDD4C2]">
                        <span className="truncate">{job.title[lang]}</span>
                        <span className="font-mono-tabular text-[#C9A45C] shrink-0">
                          {job.salaryMin.toLocaleString()} {job.currency}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#C9A45C]/15 flex justify-end">
                {confirmDeleteId === active.id ? (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-3 py-1.5 text-xs border border-[#C9A45C]/30 text-[#B9AF9E] cursor-pointer">{t.common.cancel}</button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteEmployer(active.id);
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
