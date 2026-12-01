import { Plus } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectIsLive } from '../features/projects/selectors';

export default function Header({ onNewProject }) {
  const isLive = useSelector(selectIsLive);

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#top"
            className="flex items-center gap-2 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-control bg-primary text-sm font-bold text-white"
            >
              Y
            </span>
            <span className="text-lg font-bold tracking-tight text-ink">
              Your<span className="text-primary">Work</span>
            </span>
          </a>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
              isLive
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-line bg-canvas text-muted'
            }`}
            aria-live="polite"
            title={
              isLive
                ? 'Connected to live status updates'
                : 'Live updates disconnected'
            }
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {isLive && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isLive ? 'bg-emerald-600' : 'bg-muted'
                }`}
              />
            </span>
            <span>{isLive ? 'Live' : 'Offline'}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onNewProject}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control bg-primary px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-3.5 sm:py-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Project</span>
        </button>
      </div>
    </header>
  );
}
