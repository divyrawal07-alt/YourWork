import { createSlice, nanoid } from '@reduxjs/toolkit';
import { mockProjects, PROJECT_STATUSES } from '../../data/mockProjects';

export const STORAGE_KEY = 'yourwork_projects_v1';

export function loadProjectsFromStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return mockProjects;

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return mockProjects;

    const valid = parsed.every(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        PROJECT_STATUSES.includes(item.status) &&
        typeof item.createdAt === 'string'
    );

    return valid ? parsed : mockProjects;
  } catch {
    return mockProjects;
  }
}

export function saveProjectsToStorage(projects) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota or privacy-mode errors so UI stays responsive
  }
}

const initialState = {
  projects: loadProjectsFromStorage(),
  searchQuery: '',
  statusFilter: 'All',
  sortBy: 'newest',
  isLive: false,
  lastUpdatedId: null,
  toast: null,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    addProject: {
      reducer(state, action) {
        state.projects.unshift(action.payload);
      },
      prepare({ name, status }) {
        return {
          payload: {
            id: `proj-${nanoid(8)}`,
            name: name.trim(),
            status,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    updateProject(state, action) {
      const { id, name, status } = action.payload;
      const target = state.projects.find((project) => project.id === id);
      if (!target) return;

      target.name = name.trim();
      target.status = status;
    },
    deleteProject(state, action) {
      const id = action.payload;
      state.projects = state.projects.filter((project) => project.id !== id);
      if (state.lastUpdatedId === id) {
        state.lastUpdatedId = null;
      }
    },
    updateProjectStatus(state, action) {
      const { id, status } = action.payload;
      const target = state.projects.find((project) => project.id === id);
      if (!target || target.status === status) return;

      target.status = status;
      state.lastUpdatedId = id;
      state.toast = {
        id: `${id}-${Date.now()}`,
        message: `${target.name} moved to ${status}`,
        status,
      };
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    resetFilters(state) {
      state.searchQuery = '';
      state.statusFilter = 'All';
      state.sortBy = 'newest';
    },
    setSocketLive(state, action) {
      state.isLive = Boolean(action.payload);
    },
    clearHighlight(state, action) {
      if (!action.payload || state.lastUpdatedId === action.payload) {
        state.lastUpdatedId = null;
      }
    },
    dismissToast(state) {
      state.toast = null;
    },
  },
});

export const {
  addProject,
  updateProject,
  deleteProject,
  updateProjectStatus,
  setSearchQuery,
  setStatusFilter,
  setSortBy,
  resetFilters,
  setSocketLive,
  clearHighlight,
  dismissToast,
} = projectsSlice.actions;

export default projectsSlice.reducer;
