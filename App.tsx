import { useCallback, useEffect, useState } from 'react';
import { CrestHeader } from './components/CrestHeader';
import { DekyControlModal } from './components/DekyControlModal';
import { LuxuryHome } from './components/LuxuryHome';
import { MitroxPortalModal } from './components/MitroxPortalModal';
import { CandidatesModule } from './components/modules/CandidatesModule';
import { EmployersModule } from './components/modules/EmployersModule';
import { JobsModule } from './components/modules/JobsModule';
import { VaultModule } from './components/modules/VaultModule';
import { usePortalStore } from './store/usePortalStore';
import type { ActiveView, Lang } from './types';

const LANG_STORAGE_KEY = 'joblibelle_lang_v1';

function loadInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'DE' || saved === 'BHS' || saved === 'EN') return saved;
  } catch {
    // Ignore storage read failure.
  }
  return 'DE';
}

export default function App() {
  const store = usePortalStore();
  const [lang, setLang] = useState<Lang>(() => loadInitialLang());
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [dekyOpen, setDekyOpen] = useState(false);
  const [mitroxOpen, setMitroxOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleChangeLang = useCallback((next: Lang) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage write failure.
    }
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDekyOpen(false);
        setMitroxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F4EFE6]">
      <CrestHeader
        lang={lang}
        activeView={activeView}
        subtitle={store.db.settings.portalTagline[lang]}
        onChangeLang={handleChangeLang}
        onOpenMitrox={() => setMitroxOpen(true)}
        onOpenDeky={() => setDekyOpen(true)}
        onGoHome={() => handleNavigate('home')}
      />

      {activeView === 'home' && (
        <LuxuryHome lang={lang} db={store.db} onNavigate={handleNavigate} />
      )}

      {activeView === 'jobs' && (
        <JobsModule
          lang={lang}
          jobs={store.db.jobs}
          employers={store.db.employers}
          onBack={() => handleNavigate('home')}
          onAddJob={store.addJob}
          onUpdateJob={store.updateJob}
          onToggleBookmark={store.toggleBookmarkJob}
          onDeleteJob={store.deleteJob}
          onSubmitApplication={store.addApplication}
          onNotify={notify}
        />
      )}

      {activeView === 'candidates' && (
        <CandidatesModule
          lang={lang}
          candidates={store.db.candidates}
          jobs={store.db.jobs}
          onBack={() => handleNavigate('home')}
          onAddCandidate={store.addCandidate}
          onUpdateCandidate={store.updateCandidate}
          onDeleteCandidate={store.deleteCandidate}
          onNotify={notify}
        />
      )}

      {activeView === 'employers' && (
        <EmployersModule
          lang={lang}
          employers={store.db.employers}
          jobs={store.db.jobs}
          onBack={() => handleNavigate('home')}
          onAddEmployer={store.addEmployer}
          onUpdateEmployer={store.updateEmployer}
          onDeleteEmployer={store.deleteEmployer}
          onNavigateJobs={() => handleNavigate('jobs')}
          onNotify={notify}
        />
      )}

      {activeView === 'vault' && (
        <VaultModule
          lang={lang}
          applications={store.db.applications}
          jobs={store.db.jobs}
          onBack={() => handleNavigate('home')}
          onAddApplication={store.addApplication}
          onMoveStage={store.moveApplicationStage}
          onUpdateApplication={store.updateApplication}
          onDeleteApplication={store.deleteApplication}
          onNotify={notify}
        />
      )}

      {dekyOpen && (
        <DekyControlModal
          lang={lang}
          db={store.db}
          storageBytes={store.storageBytes}
          crossTabConnected={store.crossTabConnected}
          onClose={() => setDekyOpen(false)}
          onNavigate={handleNavigate}
          onUpdateSettings={store.updateSettings}
          onExportJson={store.exportDatabase}
          onImportJson={store.importDatabase}
          onResetDatabase={store.resetDatabase}
          onDeleteJob={store.deleteJob}
          onDeleteCandidate={store.deleteCandidate}
          onDeleteEmployer={store.deleteEmployer}
          onDeleteApplication={store.deleteApplication}
          onNotify={notify}
        />
      )}

      {mitroxOpen && (
        <MitroxPortalModal
          lang={lang}
          db={store.db}
          activeView={activeView}
          onClose={() => setMitroxOpen(false)}
          onNavigate={handleNavigate}
          onOpenDeky={() => setDekyOpen(true)}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] border border-[#C9A45C]/60 bg-[#10131C]/95 px-4 py-2.5 text-xs tracking-[0.06em] text-[#F4DFA8] shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
