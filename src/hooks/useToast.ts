import { create } from 'zustand';

export type ToastMessage = {
  id: string;
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'info';
};

type ToastStore = {
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
};

export const useToast = create<ToastStore>((set, get) => ({
  toasts: [],
  pushToast: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set({ toasts: [...get().toasts.slice(-3), { ...toast, id }] });
    window.setTimeout(() => {
      get().dismissToast(id);
    }, 3400);
  },
  dismissToast: (id) =>
    set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));
