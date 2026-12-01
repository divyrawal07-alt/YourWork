import { Calendar, Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatProjectDate } from './ProjectTable';

export default function ProjectCard({
  project,
  isHighlighted,
  onEdit,
  onDelete,
}) {
  return (
    <article
      className={`rounded-card border p-4 transition-colors duration-500 ${
        isHighlighted
          ? 'border-primary-border bg-primary-soft'
          : 'border-line bg-surface'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words text-sm font-semibold text-ink">
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted tabular-nums">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {formatProjectDate(project.createdAt)}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(project)}
            aria-label={`Edit ${project.name}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-control border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-primary-border hover:bg-primary-soft hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(project)}
            aria-label={`Delete ${project.name}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-control border border-line bg-surface px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
