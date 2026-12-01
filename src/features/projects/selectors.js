import { createSelector } from '@reduxjs/toolkit';

export const selectProjects = (state) => state.projects.projects;
export const selectSearchQuery = (state) => state.projects.searchQuery;
export const selectStatusFilter = (state) => state.projects.statusFilter;
export const selectSortBy = (state) => state.projects.sortBy;
export const selectIsLive = (state) => state.projects.isLive;
export const selectLastUpdatedId = (state) => state.projects.lastUpdatedId;
export const selectToast = (state) => state.projects.toast;

export const selectProjectStats = createSelector([selectProjects], (projects) => {
  const stats = {
    total: projects.length,
    planning: 0,
    active: 0,
    onHold: 0,
    completed: 0,
  };

  for (const project of projects) {
    if (project.status === 'Planning') stats.planning += 1;
    else if (project.status === 'Active') stats.active += 1;
    else if (project.status === 'On Hold') stats.onHold += 1;
    else if (project.status === 'Completed') stats.completed += 1;
  }

  return stats;
});

export const selectFilteredAndSortedProjects = createSelector(
  [selectProjects, selectSearchQuery, selectStatusFilter, selectSortBy],
  (projects, searchQuery, statusFilter, sortBy) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((project) => {
      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter;
      const matchesQuery =
        normalizedQuery === '' ||
        project.name.toLowerCase().includes(normalizedQuery);
      return matchesStatus && matchesQuery;
    });

    // Copy before sorting so the memoised input array is never mutated
    return [...filtered].sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }
);
