import { useSelector } from 'react-redux';
import { selectProjectStats } from '../features/projects/selectors';

export default function StatCards() {
  const stats = useSelector(selectProjectStats);

  const cards = [
    {
      label: 'Total Projects',
      value: stats.total,
      accent: true,
    },
    {
      label: 'Planning',
      value: stats.planning,
      accent: false,
    },
    {
      label: 'Active',
      value: stats.active,
      accent: false,
    },
    {
      label: 'On Hold',
      value: stats.onHold,
      accent: false,
    },
    {
      label: 'Completed',
      value: stats.completed,
      accent: false,
    },
  ];

  return (
    <section aria-label="Project statistics">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`rounded-card border border-line bg-surface p-4 sm:p-5 ${
              card.accent ? 'col-span-2 lg:col-span-1' : ''
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted">
              {card.label}
            </p>
            <p
              className={`mt-2 text-2xl font-semibold tabular-nums sm:text-3xl ${
                card.accent ? 'text-primary-text' : 'text-ink'
              }`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
