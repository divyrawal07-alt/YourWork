import { FolderOpen, Plus, RotateCcw } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { resetFilters } from '../features/projects/projectsSlice';

export default function EmptyState({ hasActiveFilters, onNewProject }) {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-line bg-surface px-6 py-14 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-border bg-primary-soft text-primary-text">
        <FolderOpen className="h-5 w-5" aria-hidden="true" />
      </div>

      <h3 className="mt-4 text-base font-semibold text-ink">
        {hasActiveFilters ? 'No matching projects' : 'No projects yet'}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-muted">
        {hasActiveFilters
          ? 'Try adjusting your search query or clearing the status filter to see more projects.'
          : 'Get started by creating your first project to track its progress.'}
      </p>

      <div className="mt-5">
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={() => dispatch(resetFilters())}
            className="inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4 text-muted" aria-hidden="true" />
            Clear filters
          </button>
        ) : (
          <button
            type="button"
            onClick={onNewProject}
            className="inline-flex items-center gap-1.5 rounded-control bg-primary px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Project
          </button>
        )}
      </div>
    </div>
  );
}
