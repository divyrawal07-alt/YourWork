import { useEffect, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addProject, updateProject } from '../features/projects/projectsSlice';
import { PROJECT_STATUSES } from '../data/mockProjects';

export default function ProjectFormModal({ isOpen, project, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(project);

  const [name, setName] = useState('');
  const [status, setStatus] = useState('Planning');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef(null);
  const nameInputRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setName(project ? project.name : '');
    setStatus(project ? project.status : 'Planning');
    setError('');
    setSubmitted(false);

    const frame = window.requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, project]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateName = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Project name is required.';
    if (trimmed.length < 3) {
      return 'Project name must be at least 3 characters.';
    }
    return '';
  };

  const handleNameChange = (event) => {
    const nextValue = event.target.value;
    setName(nextValue);
    if (submitted) {
      setError(validateName(nextValue));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    const validationError = validateName(name);
    if (validationError) {
      setError(validationError);
      nameInputRef.current?.focus();
      return;
    }

    if (isEditing) {
      dispatch(updateProject({ id: project.id, name, status }));
    } else {
      dispatch(addProject({ name, status }));
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-card border border-line bg-surface p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="project-modal-title"
              className="text-lg font-semibold text-ink"
            >
              {isEditing ? 'Edit Project' : 'New Project'}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {isEditing
                ? 'Update the project details below.'
                : 'Create a new project to start tracking its status.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-control p-1.5 text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="project-name-input"
              className="block text-sm font-medium text-ink"
            >
              Project Name <span className="text-primary-text">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="project-name-input"
              type="text"
              value={name}
              onChange={handleNameChange}
              placeholder="e.g., Customer Portal v2"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'project-name-error' : undefined}
              className={`mt-1.5 block w-full rounded-control border bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
                error
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-line'
              }`}
            />
            {error && (
              <p
                id="project-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="project-status-select"
              className="block text-sm font-medium text-ink"
            >
              Status
            </label>
            <div className="relative mt-1.5">
              <select
                id="project-status-select"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="block w-full cursor-pointer appearance-none rounded-control border border-line bg-surface py-2 pl-3 pr-9 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
              >
                {PROJECT_STATUSES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-control border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {isEditing ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
