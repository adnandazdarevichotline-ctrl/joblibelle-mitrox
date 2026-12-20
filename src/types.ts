export type Lang = 'DE' | 'BHS' | 'EN';

export type ActiveView = 'home' | 'jobs' | 'candidates' | 'employers' | 'vault';

export type WorkModel = 'On-site' | 'Hybrid' | 'Remote';

export type JobStatus = 'Open' | 'Urgent' | 'Paused' | 'Filled';

export type CandidateStatus = 'Available' | 'Shortlisted' | 'Interview' | 'Placed';

export type ApplicationStage =
  | 'New'
  | 'Screening'
  | 'Interview'
  | 'Offer'
  | 'Placed'
  | 'Archived';

export type PartnerTier = 'Strategic' | 'Preferred' | 'Verified';

export interface LocalizedText {
  DE: string;
  BHS: string;
  EN: string;
}

export interface Job {
  id: string;
  code: string;
  title: LocalizedText;
  employerId: string;
  companyName: string;
  location: string;
  country: 'DE' | 'AT' | 'CH' | 'HR' | 'BA' | 'RS';
  sector: string;
  workModel: WorkModel;
  contractType: string;
  salaryMin: number;
  salaryMax: number;
  currency: 'EUR' | 'CHF';
  languages: Lang[];
  status: JobStatus;
  summary: string;
  requirements: string[];
  bookmarked: boolean;
  createdAt: string;
}

export interface Candidate {
  id: string;
  code: string;
  fullName: string;
  role: string;
  location: string;
  targetRegions: string[];
  languages: Lang[];
  germanLevel: 'A2' | 'B1' | 'B2' | 'C1' | 'Native';
  yearsExperience: number;
  status: CandidateStatus;
  email: string;
  phone: string;
  visaReady: boolean;
  skills: string[];
  notes: string;
  createdAt: string;
}

export interface Employer {
  id: string;
  code: string;
  name: string;
  sector: string;
  city: string;
  country: 'DE' | 'AT' | 'CH' | 'HR' | 'BA' | 'RS';
  contactName: string;
  contactEmail: string;
  tier: PartnerTier;
  relocationSupport: boolean;
  website: string;
  notes: string;
  createdAt: string;
}

export interface Application {
  id: string;
  code: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  candidateName: string;
  candidateEmail: string;
  candidateId?: string;
  stage: ApplicationStage;
  language: Lang;
  interviewDate?: string;
  salaryExpectation: string;
  notes: string;
  updatedAt: string;
  createdAt: string;
}

export interface PortalSettings {
  portalTagline: LocalizedText;
  regionFocus: string;
  globeGlow: 'subtle' | 'balanced' | 'radiant';
  showCardPhotography: boolean;
  autoCrossTabSync: boolean;
}

export interface SyncLogEntry {
  id: string;
  timestamp: string;
  area: 'Jobs' | 'Candidates' | 'Employers' | 'Vault' | 'System' | 'Settings';
  action: string;
  detail: string;
}

export interface PortalDatabase {
  version: number;
  lastSyncedAt: string;
  jobs: Job[];
  candidates: Candidate[];
  employers: Employer[];
  applications: Application[];
  settings: PortalSettings;
  activityLog: SyncLogEntry[];
}
