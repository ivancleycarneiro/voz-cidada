import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  variant: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.variant === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 lg:bottom-6 lg:left-auto lg:right-6 lg:translate-x-0"
    >
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-md ${
          isSuccess
            ? 'border-emerald-200 bg-emerald-50/95 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/95 dark:text-emerald-100'
            : 'border-indigo-200 bg-indigo-50/95 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/95 dark:text-indigo-100'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        ) : (
          <Info size={18} className="shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
        )}
        <span className="flex-1">{toast.text}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar notificação"
          className="rounded-md p-1 transition hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-white/10"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
