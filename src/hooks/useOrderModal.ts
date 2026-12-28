import { create } from 'zustand';
import type { Product } from '@/config/catalog';

export type DispatchChannel = 'whatsapp' | 'telegram';

type OrderModalStore = {
  product: Product | null;
  channel: DispatchChannel;
  initialVariationId?: string;
  openOrderModal: (
    product: Product,
    channel?: DispatchChannel,
    initialVariationId?: string
  ) => void;
  closeOrderModal: () => void;
};

export const useOrderModal = create<OrderModalStore>((set) => ({
  product: null,
  channel: 'whatsapp',
  initialVariationId: undefined,
  openOrderModal: (product, channel = 'whatsapp', initialVariationId) =>
    set({ product, channel, initialVariationId }),
  closeOrderModal: () => set({ product: null, initialVariationId: undefined }),
}));
