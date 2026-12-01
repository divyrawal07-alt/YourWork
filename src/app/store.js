import { configureStore } from '@reduxjs/toolkit';
import projectsReducer, {
  saveProjectsToStorage,
} from '../features/projects/projectsSlice';

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
  },
});

// Only persist to localStorage when the projects array reference changes
let previousProjects = store.getState().projects.projects;
store.subscribe(() => {
  const currentProjects = store.getState().projects.projects;
  if (currentProjects !== previousProjects) {
    previousProjects = currentProjects;
    saveProjectsToStorage(currentProjects);
  }
});
