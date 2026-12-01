const STATUS_STYLES = {
  Planning: {
    pill: 'border-primary-border bg-primary-soft text-primary-text',
    dot: 'bg-primary',
  },
  Active: {
    pill: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    dot: 'bg-emerald-600',
  },
  'On Hold': {
    pill: 'border-amber-200 bg-amber-50 text-amber-800',
    dot: 'bg-amber-600',
  },
  Completed: {
    pill: 'border-sky-200 bg-sky-50 text-sky-800',
    dot: 'bg-sky-600',
  },
};

export default function StatusBadge({ status }) {
  const styles = STATUS_STYLES[status] || STATUS_STYLES.Planning;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${styles.pill}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
