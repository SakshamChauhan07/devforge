import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { IconButton } from './IconButton';

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <CheckCircle2 size={16} color="var(--success-500)" />
          ) : toast.tone === 'error' ? (
            <AlertCircle size={16} color="var(--danger-500)" />
          ) : (
            <Info size={16} color="var(--info-500)" />
          );
        return (
          <div key={toast.id} className="toast animate-fade-in" role="status">
            {icon}
            <span style={{ flex: 1 }}>{toast.message}</span>
            <IconButton label="Dismiss notification" onClick={() => dismissToast(toast.id)}>
              <X size={14} />
            </IconButton>
          </div>
        );
      })}
    </div>
  );
}
