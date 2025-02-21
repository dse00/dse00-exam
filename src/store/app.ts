import { create } from 'zustand';

import { LanguageEnum } from '@/constants';

export type State = {
  loginDialogOpen: boolean;
  setLoginDialogOpen: (open: boolean) => void;
  language: LanguageEnum | null;
  setLanguage: (language: LanguageEnum) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  callForSubscriptionDialogOpen: boolean;
  setCallForSubscriptionDialogOpen: (open: boolean, message?: string) => void;
  callForSubscriptionMessage: string;
  scoreChartDialogOpen: boolean;
  setScoreChartDialogOpen: (open: boolean) => void;

  showUserGuide: boolean;
  setShowUserGuide: (show: boolean) => void;
};

export const useAppStore = create<State>((set, get) => ({
  loginDialogOpen: false,
  setLoginDialogOpen: (open: boolean) => set({ loginDialogOpen: open }),
  language: null,
  setLanguage: (language: LanguageEnum) => set({ language }),
  loading: false,
  setLoading: (loading: boolean) => set({ loading }),
  callForSubscriptionDialogOpen: false,
  setCallForSubscriptionDialogOpen: (open: boolean, message?: string) => {
    set({ callForSubscriptionDialogOpen: open, callForSubscriptionMessage: message });
  },
  callForSubscriptionMessage: '',
  scoreChartDialogOpen: false,
  setScoreChartDialogOpen: (open: boolean) => set({ scoreChartDialogOpen: open }),

  showUserGuide: false,
  setShowUserGuide: (show: boolean) => set({ showUserGuide: show }),
}));
