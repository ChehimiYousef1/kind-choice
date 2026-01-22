import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type OnboardingStep = 
  | 'welcome'
  | 'transparency'
  | 'education'
  | 'intention'
  | 'identity'
  | 'duration'
  | 'cooldown'
  | 'complete';

export type AppState = 
  | 'idle'
  | 'onboarding'
  | 'cooldown'
  | 'active'
  | 'urge-support';

interface UserCommitment {
  intention: string;
  identity: string;
  durationDays: number;
  startDate: string | null;
  cooldownEndDate: string | null;
}

interface ModestyStore {
  // App state
  appState: AppState;
  setAppState: (state: AppState) => void;
  
  // Onboarding
  onboardingStep: OnboardingStep;
  setOnboardingStep: (step: OnboardingStep) => void;
  
  // User commitment
  commitment: UserCommitment;
  setIntention: (intention: string) => void;
  setIdentity: (identity: string) => void;
  setDuration: (days: number) => void;
  activateCommitment: () => void;
  
  // Progress
  getDaysInCommitment: () => number;
  getCooldownRemaining: () => { hours: number; minutes: number; seconds: number } | null;
  
  // Reset
  reset: () => void;
}

const initialCommitment: UserCommitment = {
  intention: '',
  identity: '',
  durationDays: 30,
  startDate: null,
  cooldownEndDate: null,
};

export const useModestyStore = create<ModestyStore>()(
  persist(
    (set, get) => ({
      appState: 'idle',
      onboardingStep: 'welcome',
      commitment: initialCommitment,
      
      setAppState: (state) => set({ appState: state }),
      setOnboardingStep: (step) => set({ onboardingStep: step }),
      
      setIntention: (intention) => 
        set((state) => ({ 
          commitment: { ...state.commitment, intention } 
        })),
      
      setIdentity: (identity) => 
        set((state) => ({ 
          commitment: { ...state.commitment, identity } 
        })),
      
      setDuration: (durationDays) => 
        set((state) => ({ 
          commitment: { ...state.commitment, durationDays } 
        })),
      
      activateCommitment: () => {
        const cooldownEnd = new Date();
        cooldownEnd.setHours(cooldownEnd.getHours() + 72);
        
        set((state) => ({
          appState: 'cooldown',
          onboardingStep: 'complete',
          commitment: {
            ...state.commitment,
            cooldownEndDate: cooldownEnd.toISOString(),
          },
        }));
      },
      
      getDaysInCommitment: () => {
        const { commitment } = get();
        if (!commitment.startDate) return 0;
        
        const start = new Date(commitment.startDate);
        const now = new Date();
        const diff = now.getTime() - start.getTime();
        return Math.floor(diff / (1000 * 60 * 60 * 24));
      },
      
      getCooldownRemaining: () => {
        const { commitment } = get();
        if (!commitment.cooldownEndDate) return null;
        
        const end = new Date(commitment.cooldownEndDate);
        const now = new Date();
        const diff = end.getTime() - now.getTime();
        
        if (diff <= 0) return null;
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        return { hours, minutes, seconds };
      },
      
      reset: () => set({
        appState: 'idle',
        onboardingStep: 'welcome',
        commitment: initialCommitment,
      }),
    }),
    {
      name: 'modesty-storage',
    }
  )
);
