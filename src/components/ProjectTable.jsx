import { Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export function formatProjectDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export default function ProjectTable({
  projects,
  lastUpdatedId,
  onEdit,
  onDelete,
}) {
  return (
    <div className="hidden overflow-hidden rounded-card border border-line bg-surface md:block">
      <table className="min-w-full divide-y divide-line text-left">
        <thead className="bg-canvas">
          <tr>
            <th
              scope="col"
              className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Project Name
            </th>
            <th
              scope="col"
              className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Status
            </th>
            <th
              scope="col"
              className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Created Date
            </th>
            <th
              scope="col"
              className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-muted"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-surface">
          {projects.map((project) => {
            const isHighlighted = project.id === lastUpdatedId;

            return (
              <tr
                key={project.id}
                className={`transition-colors duration-500 ${
                  isHighlighted ? 'bg-primary-soft' : 'hover:bg-canvas/70'
                }`}
              >
                <td className="max-w-md break-words px-5 py-4 text-sm font-medium text-ink">
                  {project.name}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-5 py-4 text-sm text-muted tabular-nums">
                  {formatProjectDate(project.createdAt)}
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(project)}
                      aria-label={`Edit ${project.name}`}
                      className="inline-flex items-center gap-1 rounded-control border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary-border hover:bg-primary-soft hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(project)}
                      aria-label={`Delete ${project.name}`}
                      className="inline-flex items-center gap-1 rounded-control border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
