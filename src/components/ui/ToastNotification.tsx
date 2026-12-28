import { CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export function ToastNotification() {
  const toasts = useToast((s) => s.toasts);
  const dismissToast = useToast((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed right-4 bottom-20 z-[80] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2.5 md:bottom-6"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-start gap-3 rounded-2xl border border-[#463B30] bg-[#26231F] px-4 py-3 text-[#FAF5ED] shadow-xl"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89462]" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C89462]" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-[#D5CBC0]">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-[#C7BFB3] hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
