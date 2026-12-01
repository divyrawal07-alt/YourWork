import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Header from './components/Header';
import StatCards from './components/StatCards';
import SearchFilterBar from './components/SearchFilterBar';
import ProjectTable from './components/ProjectTable';
import ProjectCard from './components/ProjectCard';
import ProjectFormModal from './components/ProjectFormModal';
import ConfirmDialog from './components/ConfirmDialog';
import EmptyState from './components/EmptyState';
import Toast from './components/Toast';
import { useProjectSocket } from './hooks/useProjectSocket';
import {
  selectFilteredAndSortedProjects,
  selectLastUpdatedId,
  selectProjects,
  selectSearchQuery,
  selectStatusFilter,
} from './features/projects/selectors';

function ProjectListSkeleton() {
  return (
    <div
      className="space-y-3 rounded-card border border-line bg-surface p-4 sm:p-5"
      aria-busy="true"
      aria-label="Loading projects"
    >
      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="flex animate-pulse items-center justify-between gap-4 border-b border-line pb-3 last:border-b-0 last:pb-0"
        >
          <div className="h-4 w-48 rounded bg-line" />
          <div className="h-5 w-20 rounded-full bg-line" />
          <div className="hidden h-4 w-24 rounded bg-line sm:block" />
          <div className="h-7 w-24 rounded-control bg-line" />
        </div>
      ))}
    </div>
  );
}

export default function App() {
  useProjectSocket();

  const allProjects = useSelector(selectProjects);
  const projects = useSelector(selectFilteredAndSortedProjects);
  const lastUpdatedId = useSelector(selectLastUpdatedId);
  const searchQuery = useSelector(selectSearchQuery);
  const statusFilter = useSelector(selectStatusFilter);

  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 300);
    return () => window.clearTimeout(timer);
  }, []);

  const hasActiveFilters =
    searchQuery.trim() !== '' || statusFilter !== 'All';

  const handleNewProject = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Header onNewProject={handleNewProject} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 pb-24 pt-6 sm:px-6 sm:pb-24 sm:pt-8 lg:px-8">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Projects
          </h1>
          <p className="mt-1 text-sm text-muted">
            Track project milestones, status changes, and delivery progress in
            one place.
          </p>
        </div>

        <StatCards />

        <section aria-label="Project controls and list" className="space-y-4">
          <SearchFilterBar />

          {!isLoading && (
            <div className="flex items-center justify-between px-0.5 text-xs text-muted">
              <span>
                Showing{' '}
                <strong className="font-medium text-ink">
                  {projects.length}
                </strong>{' '}
                of{' '}
                <strong className="font-medium text-ink">
                  {allProjects.length}
                </strong>{' '}
                {allProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>
          )}

          {isLoading ? (
            <ProjectListSkeleton />
          ) : projects.length === 0 ? (
            <EmptyState
              hasActiveFilters={hasActiveFilters}
              onNewProject={handleNewProject}
            />
          ) : (
            <>
              <ProjectTable
                projects={projects}
                lastUpdatedId={lastUpdatedId}
                onEdit={handleEditProject}
                onDelete={setDeletingProject}
              />
              <div className="grid grid-cols-1 gap-3 md:hidden">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isHighlighted={project.id === lastUpdatedId}
                    onEdit={handleEditProject}
                    onDelete={setDeletingProject}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      </main>

      <ProjectFormModal
        isOpen={isFormOpen}
        project={editingProject}
        onClose={handleCloseForm}
      />

      <ConfirmDialog
        project={deletingProject}
        onClose={() => setDeletingProject(null)}
      />

      <Toast />
    </div>
  );
}
