import { create } from 'zustand';

export type InquiryTarget = {
  code: string;
  name: string;
  slug?: string;
};

type InquiryStore = {
  target: InquiryTarget | null;
  openInquiry: (target: InquiryTarget) => void;
  closeInquiry: () => void;
};

export const useInquiry = create<InquiryStore>((set) => ({
  target: null,
  openInquiry: (target) => set({ target }),
  closeInquiry: () => set({ target: null }),
}));
