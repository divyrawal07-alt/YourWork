import { useEffect, useState } from 'react';
import { ArrowUpDown, ChevronDown, Filter, Search, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { PROJECT_STATUSES } from '../data/mockProjects';
import {
  setSearchQuery,
  setSortBy,
  setStatusFilter,
} from '../features/projects/projectsSlice';
import {
  selectSearchQuery,
  selectSortBy,
  selectStatusFilter,
} from '../features/projects/selectors';
import { useDebounce } from '../hooks/useDebounce';

export default function SearchFilterBar() {
  const dispatch = useDispatch();
  const reduxSearchQuery = useSelector(selectSearchQuery);
  const statusFilter = useSelector(selectStatusFilter);
  const sortBy = useSelector(selectSortBy);

  const [inputValue, setInputValue] = useState(reduxSearchQuery);
  const debouncedInput = useDebounce(inputValue, 300);

  useEffect(() => {
    if (debouncedInput !== reduxSearchQuery) {
      dispatch(setSearchQuery(debouncedInput));
    }
  }, [debouncedInput, reduxSearchQuery, dispatch]);

  // Keep local input in sync when filters are reset externally (e.g. EmptyState)
  useEffect(() => {
    if (reduxSearchQuery === '' && inputValue !== '') {
      setInputValue('');
    }
  }, [reduxSearchQuery]);

  const handleClearSearch = () => {
    setInputValue('');
    dispatch(setSearchQuery(''));
  };

  return (
    <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
      <div className="relative w-full sm:max-w-xs md:max-w-sm">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <label htmlFor="project-search" className="sr-only">
          Search projects by name
        </label>
        <input
          id="project-search"
          type="search"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Search projects..."
          className="block w-full rounded-control border border-line bg-canvas py-2 pl-9 pr-9 text-sm text-ink placeholder:text-muted focus-visible:border-primary focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
        />
        {inputValue && (
          <button
            type="button"
            onClick={handleClearSearch}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:flex-none">
          <Filter
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="status-filter" className="sr-only">
            Filter by status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) => dispatch(setStatusFilter(event.target.value))}
            className="block w-full cursor-pointer appearance-none rounded-control border border-line bg-surface py-2 pl-8 pr-8 text-sm text-ink focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 sm:w-44"
          >
            <option value="All">All Statuses</option>
            {PROJECT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>

        <div className="relative flex-1 sm:flex-none">
          <ArrowUpDown
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <label htmlFor="sort-by" className="sr-only">
            Sort projects
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(event) => dispatch(setSortBy(event.target.value))}
            className="block w-full cursor-pointer appearance-none rounded-control border border-line bg-surface py-2 pl-8 pr-8 text-sm text-ink focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 sm:w-44"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name (A–Z)</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
