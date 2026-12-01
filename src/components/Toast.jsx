import { Activity, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { dismissToast } from '../features/projects/projectsSlice';
import { selectToast } from '../features/projects/selectors';

export default function Toast() {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-40 flex w-[calc(100%-2rem)] max-w-sm items-center justify-between gap-3 rounded-card border border-primary-border bg-surface px-4 py-3 shadow-sm sm:w-auto"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-text">
          <Activity className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-ink">{toast.message}</p>
      </div>

      <button
        type="button"
        onClick={() => dispatch(dismissToast())}
        aria-label="Dismiss notification"
        className="rounded-control p-1 text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
