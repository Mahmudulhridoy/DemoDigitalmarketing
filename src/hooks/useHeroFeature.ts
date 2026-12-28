import { create } from 'zustand';
import { defaultHeroFeature, getHeroFeatureById, type HeroFeature } from '@/config/heroFeatures';

export type PendulumCustomState = {
  speed: number;
  tileScale: number;
  wipe: boolean;
  bgOverride?: string;
  bg2Override?: string;
  tileOverride?: string;
  inkOverride?: string;
  paperOverride?: string;
  fontOverride?: HeroFeature['fontId'];
  customCode?: string;
  customAnswer?: string;
  customQuestions?: string[];
};

type HeroFeatureStore = {
  activeFeatureId: string;
  custom: PendulumCustomState;
  selectFeature: (id: string, opts?: { scrollToHero?: boolean; focusHeading?: boolean }) => void;
  updateCustom: (patch: Partial<PendulumCustomState>) => void;
  resetCustom: () => void;
  getActiveFeature: () => HeroFeature;
};

const initialCustom = (feature: HeroFeature): PendulumCustomState => ({
  speed: 1,
  tileScale: 1,
  wipe: feature.wipe,
});

export const useHeroFeature = create<HeroFeatureStore>((set, get) => ({
  activeFeatureId: defaultHeroFeature.id,
  custom: initialCustom(defaultHeroFeature),
  selectFeature: (id, opts) => {
    const feature = getHeroFeatureById(id);
    set({
      activeFeatureId: feature.id,
      custom: initialCustom(feature),
    });
    if (opts?.scrollToHero) {
      const heroEl = document.getElementById('pendulum-hero');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (opts.focusHeading) {
        window.setTimeout(() => {
          document.getElementById('hero-active-heading')?.focus({ preventScroll: true });
        }, 480);
      }
    }
  },
  updateCustom: (patch) => set((state) => ({ custom: { ...state.custom, ...patch } })),
  resetCustom: () => {
    const feature = getHeroFeatureById(get().activeFeatureId);
    set({ custom: initialCustom(feature) });
  },
  getActiveFeature: () => getHeroFeatureById(get().activeFeatureId),
}));
