import { create } from 'zustand';
import type { Product } from '@/config/catalog';

export type DispatchChannel = 'whatsapp' | 'telegram';

type OrderModalStore = {
  product: Product | null;
  channel: DispatchChannel;
  openOrderModal: (product: Product, channel?: DispatchChannel) => void;
  closeOrderModal: () => void;
};

export const useOrderModal = create<OrderModalStore>((set) => ({
  product: null,
  channel: 'whatsapp',
  openOrderModal: (product, channel = 'whatsapp') => set({ product, channel }),
  closeOrderModal: () => set({ product: null }),
}));
