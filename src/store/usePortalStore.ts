import { create } from 'zustand';

export type PortalSection = 'home' | 'candidates' | 'employers' | 'jobs' | 'vault';

interface PortalState {
  activeSection: PortalSection;
  setActiveSection: (section: PortalSection) => void;
  isMitroxOpen: boolean;
  setMitroxOpen: (open: boolean) => void;
  isDekyOpen: boolean;
  setDekyOpen: (open: boolean) => void;
}

export const usePortalStore = create<PortalState>((set) => ({
  activeSection: 'home',
  setActiveSection: (section) => set({ activeSection: section }),
  isMitroxOpen: false,
  setMitroxOpen: (open) => set({ isMitroxOpen: open }),
  isDekyOpen: false,
  setDekyOpen: (open) => set({ isDekyOpen: open }),
}));
