import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface ToastState {
  id: number;
  kind: 'success' | 'error';
  message: string;
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.kind === 'success';
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 max-w-sm flex items-start gap-3 px-4 py-3.5 rounded-xl border shadow-xl ${
        isSuccess
          ? 'bg-[#141418] border-[#49B63E]/40 text-[#F5F5F2]'
          : 'bg-[#141418] border-[#E03A2D]/45 text-[#F5F5F2]'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 text-[#49B63E] shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-4 h-4 text-[#E03A2D] shrink-0 mt-0.5" />
      )}
      <p className="text-sm leading-snug flex-1">{toast.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="text-[#A8A8B3] hover:text-[#F5F5F2] transition-colors cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
