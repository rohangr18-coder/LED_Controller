import {AlertTriangle, CheckCircle2, Info, X} from 'lucide-react';
import type {ToastMessage} from '../types/driver';

interface ToastNotificationProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function ToastNotification({toast, onDismiss}: ToastNotificationProps) {
  if (!toast) return null;

  const icon =
    toast.variant === 'success' ? (
      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
    ) : toast.variant === 'warning' ? (
      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
    ) : (
      <Info className="h-4 w-4 shrink-0 text-sky-600" />
    );

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-40 max-w-sm rounded-lg border border-slate-200 bg-white/95 p-3.5 shadow-lg backdrop-blur-md sm:right-6 sm:bottom-6"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{icon}</div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-900">{toast.title}</p>
          <p className="mt-0.5 font-mono text-xs text-slate-500">{toast.detail}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600"
          aria-label="Dismiss notification"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
