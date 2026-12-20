import cardCandidates from '../assets/images/card_candidates_accent_1797711577650.jpg';
import cardEmployers from '../assets/images/card_employers_accent_1797711578172.jpg';
import cardJobs from '../assets/images/card_jobs_accent_1797711578951.jpg';
import cardVault from '../assets/images/card_vault_accent_1797711577625.jpg';
import obsidianBg from '../assets/images/crest_obsidian_bg_1797711575718.jpg';
import goldenGlobe from '../assets/images/golden_globe_hero_1797711578058.jpg';
import type { ApplicationStage, CandidateStatus, JobStatus, Lang } from '../types';

export const ASSETS = {
  goldenGlobe,
  obsidianBg,
  cardJobs,
  cardCandidates,
  cardEmployers,
  cardVault,
} as const;

export interface Translations {
  header: {
    mitroxPortal: string;
    dekyControl: string;
    crestSubtitle: string;
    backHome: string;
  };
  home: {
    heroTitle: string;
    heroLead: string;
    regionLine: string;
    openModule: string;
    summaryJobs: string;
    summaryCandidates: string;
    summaryEmployers: string;
    summaryPlacements: string;
    cards: {
      jobs: { index: string; kicker: string; title: string; description: string; metricLabel: string };
      candidates: { index: string; kicker: string; title: string; description: string; metricLabel: string };
      employers: { index: string; kicker: string; title: string; description: string; metricLabel: string };
      vault: { index: string; kicker: string; title: string; description: string; metricLabel: string };
    };
  };
  common: {
    search: string;
    all: string;
    save: string;
    cancel: string;
    close: string;
    delete: string;
    edit: string;
    create: string;
    confirmDelete: string;
    noResults: string;
    resetFilters: string;
    localSyncNote: string;
    syncedAt: string;
    exportJson: string;
    importJson: string;
    resetDemo: string;
    confirmReset: string;
    notes: string;
    actions: string;
    email: string;
    phone: string;
    city: string;
    country: string;
    sector: string;
    languages: string;
    status: string;
    experience: string;
    years: string;
    required: string;
  };
  jobs: {
    title: string;
    subtitle: string;
    addJob: string;
    savedOnly: string;
    applyNow: string;
    applicationSubmitted: string;
    requirements: string;
    workModel: string;
    salaryRange: string;
    contract: string;
    candidateName: string;
    salaryExpectation: string;
    coverNote: string;
    submitApplication: string;
  };
  candidates: {
    title: string;
    subtitle: string;
    addCandidate: string;
    germanLevel: string;
    visaReady: string;
    visaPending: string;
    matchingRoles: string;
    targetRegions: string;
    skills: string;
  };
  employers: {
    title: string;
    subtitle: string;
    addEmployer: string;
    contactPerson: string;
    relocationProvided: string;
    activeRoles: string;
    postRoleForPartner: string;
  };
  vault: {
    title: string;
    subtitle: string;
    newApplication: string;
    stageLabel: string;
    interviewDate: string;
    totalPipeline: string;
    activeInterviews: string;
    offersOut: string;
    placedTotal: string;
    moveStage: string;
  };
  deky: {
    title: string;
    subtitle: string;
    tabOverview: string;
    tabRecords: string;
    tabSettings: string;
    tabLog: string;
    storageLabel: string;
    crossTabLabel: string;
    crossTabActive: string;
    crossTabLocal: string;
    importSuccess: string;
    importError: string;
    resetSuccess: string;
    regionFocus: string;
    globeIntensity: string;
    showPhotography: string;
    portalSubtitle: string;
    syncBackupTitle: string;
    syncBackupDesc: string;
    dangerZone: string;
    dangerDesc: string;
  };
  mitrox: {
    title: string;
    subtitle: string;
    activeBadge: string;
    launchWorkspace: string;
    ecosystemNote: string;
  };
  stages: Record<ApplicationStage, string>;
  jobStatuses: Record<JobStatus, string>;
  candidateStatuses: Record<CandidateStatus, string>;
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  DE: {
    header: {
      mitroxPortal: 'MITROX PORTAL',
      dekyControl: 'DEKY CONTROL',
      crestSubtitle: 'DACH · BALKAN EXECUTIVE PLACEMENT',
      backHome: 'Übersicht',
    },
    home: {
      heroTitle: 'Präzise Vermittlung über Grenzen hinweg',
      heroLead:
        'Kuratierte Positionen, geprüfte Kandidatendossiers und direkte Arbeitgeberpartnerschaften zwischen Deutschland, Österreich, der Schweiz und Südosteuropa.',
      regionLine: 'Frankfurt · Wien · Zürich · Zagreb · Sarajevo · Belgrad',
      openModule: 'Bereich öffnen',
      summaryJobs: 'Offene Mandate',
      summaryCandidates: 'Kandidatendossiers',
      summaryEmployers: 'Partnerunternehmen',
      summaryPlacements: 'Aktive Pipeline',
      cards: {
        jobs: {
          index: '01',
          kicker: 'Mandate',
          title: 'Stellenmarkt',
          description: 'Geprüfte Fach- und Führungspositionen mit direkter Bewerbung.',
          metricLabel: 'Positionen',
        },
        candidates: {
          index: '02',
          kicker: 'Talente',
          title: 'Kandidaten',
          description: 'Sprachprofile, Visastatus, Qualifikationen und Matching.',
          metricLabel: 'Dossiers',
        },
        employers: {
          index: '03',
          kicker: 'Netzwerk',
          title: 'Arbeitgeber',
          description: 'Verifizierte Partnerbetriebe, Ansprechpartner und Mandate.',
          metricLabel: 'Partner',
        },
        vault: {
          index: '04',
          kicker: 'Pipeline',
          title: 'Vermittlungsarchiv',
          description: 'Bewerbungsphasen, Gesprächstermine und Abschlussübersicht.',
          metricLabel: 'Vorgänge',
        },
      },
    },
    common: {
      search: 'Suchen…',
      all: 'Alle',
      save: 'Speichern',
      cancel: 'Abbrechen',
      close: 'Schließen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      create: 'Anlegen',
      confirmDelete: 'Endgültig löschen',
      noResults: 'Keine Einträge entsprechen dem aktuellen Filter.',
      resetFilters: 'Filter zurücksetzen',
      localSyncNote: 'Lokale Datenbank synchronisiert',
      syncedAt: 'Zuletzt synchronisiert',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      resetDemo: 'Beispieldaten laden',
      confirmReset: 'Zurücksetzen bestätigen',
      notes: 'Notizen',
      actions: 'Aktionen',
      email: 'E-Mail',
      phone: 'Telefon',
      city: 'Stadt',
      country: 'Land',
      sector: 'Branche',
      languages: 'Sprachen',
      status: 'Status',
      experience: 'Erfahrung',
      years: 'Jahre',
      required: 'Pflichtfeld',
    },
    jobs: {
      title: 'Stellenmarkt',
      subtitle: 'Aktive Mandate durchsuchen, speichern, veröffentlichen und direkt bewerben.',
      addJob: 'Mandat anlegen',
      savedOnly: 'Merkliste',
      applyNow: 'Bewerbung erfassen',
      applicationSubmitted: 'Bewerbung wurde im Vermittlungsarchiv synchronisiert.',
      requirements: 'Anforderungen',
      workModel: 'Arbeitsmodell',
      salaryRange: 'Gehaltsrahmen',
      contract: 'Vertragsart',
      candidateName: 'Name des Kandidaten',
      salaryExpectation: 'Gehaltsvorstellung',
      coverNote: 'Kurzprofil / Notiz',
      submitApplication: 'Bewerbung speichern',
    },
    candidates: {
      title: 'Kandidatendossiers',
      subtitle: 'Bewerberprofile verwalten, Sprachniveaus prüfen und passenden Stellen zuordnen.',
      addCandidate: 'Dossier anlegen',
      germanLevel: 'Deutsch-Niveau',
      visaReady: 'Visumbereit / EU',
      visaPending: 'Verfahren offen',
      matchingRoles: 'Passende Mandate',
      targetRegions: 'Zielregionen',
      skills: 'Schwerpunkte',
    },
    employers: {
      title: 'Partnerunternehmen',
      subtitle: 'Arbeitgeberkontakte, Relocation-Angebote und zugeordnete Mandate pflegen.',
      addEmployer: 'Partner anlegen',
      contactPerson: 'Ansprechpartner',
      relocationProvided: 'Relocation-Paket',
      activeRoles: 'Aktive Mandate',
      postRoleForPartner: 'Mandat erfassen',
    },
    vault: {
      title: 'Vermittlungsarchiv',
      subtitle: 'Alle Bewerbungen und Platzierungen von Erstkontakt bis Vertragsabschluss.',
      newApplication: 'Vorgang anlegen',
      stageLabel: 'Phase',
      interviewDate: 'Gesprächstermin',
      totalPipeline: 'Gesamtpipeline',
      activeInterviews: 'Interviews',
      offersOut: 'Angebote',
      placedTotal: 'Vermittelt',
      moveStage: 'Phase ändern',
    },
    deky: {
      title: 'Deky Control',
      subtitle: 'Zentrale Verwaltung, lokale Datenbank-Synchronisation und Portalsteuerung.',
      tabOverview: 'Übersicht & Sync',
      tabRecords: 'Datensätze',
      tabSettings: 'Konfiguration',
      tabLog: 'Protokoll',
      storageLabel: 'Lokaler Speicher',
      crossTabLabel: 'Tab-Synchronisation',
      crossTabActive: 'Broadcast aktiv',
      crossTabLocal: 'Lokal gespeichert',
      importSuccess: 'Datenbank wurde erfolgreich importiert und synchronisiert.',
      importError: 'Ungültige JSON-Datei. Es wurden keine Daten überschrieben.',
      resetSuccess: 'Kuratierter Beispieldatensatz wurde wiederhergestellt.',
      regionFocus: 'Regionsfokus',
      globeIntensity: 'Globus-Lichtintensität',
      showPhotography: 'Kartenfotografie anzeigen',
      portalSubtitle: 'Startseiten-Leitzeile',
      syncBackupTitle: 'Sicherung & Datenabgleich',
      syncBackupDesc:
        'Alle Änderungen werden sofort lokal gespeichert und über geöffnete Tabs hinweg synchronisiert. Für den Gerätewechsel nutzen Sie Export oder Import.',
      dangerZone: 'Zurücksetzen',
      dangerDesc: 'Setzt alle Mandate, Kandidaten, Partner und Vorgänge auf den Startzustand zurück.',
    },
    mitrox: {
      title: 'Mitrox Portal',
      subtitle: 'Verbundene Arbeitsbereiche und direkter Modulwechsel.',
      activeBadge: 'Aktiv',
