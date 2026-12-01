import { PROJECT_STATUSES } from '../data/mockProjects';

const MIN_INTERVAL_MS = 5000;
const MAX_INTERVAL_MS = 8000;
const TICK_MS = 500;

function randomDelayMs() {
  return (
    MIN_INTERVAL_MS +
    Math.floor(Math.random() * (MAX_INTERVAL_MS - MIN_INTERVAL_MS + 1))
  );
}

/**
 * Simulates a WebSocket connection using setInterval.
 * Emits a random project status transition every 5-8 seconds.
 */
export class MockSocket {
  constructor({ getProjects, statuses = PROJECT_STATUSES } = {}) {
    this.getProjects = getProjects;
    this.statuses = statuses;
    this.onopen = null;
    this.onmessage = null;
    this.onclose = null;
    this.intervalId = null;
    this.openTimerId = null;
    this.isConnected = false;
    this.nextEmitAt = 0;
  }

  connect() {
    if (this.isConnected || this.openTimerId !== null) return;

    this.openTimerId = window.setTimeout(() => {
      this.openTimerId = null;
      this.isConnected = true;
      this.nextEmitAt = Date.now() + randomDelayMs();
      this.onopen?.({ type: 'open' });

      // Poll on a fixed interval so each emission can still use a 5-8s jitter
      this.intervalId = window.setInterval(() => {
        if (!this.isConnected || Date.now() < this.nextEmitAt) return;
        this.emitRandomStatusUpdate();
        this.nextEmitAt = Date.now() + randomDelayMs();
      }, TICK_MS);
    }, 50);
  }

  emitRandomStatusUpdate() {
    const projects =
      typeof this.getProjects === 'function' ? this.getProjects() : [];
    if (!projects.length) return;

    const project = projects[Math.floor(Math.random() * projects.length)];
    const candidateStatuses = this.statuses.filter(
      (status) => status !== project.status
    );
    if (!candidateStatuses.length) return;

    const nextStatus =
      candidateStatuses[Math.floor(Math.random() * candidateStatuses.length)];

    this.onmessage?.({
      type: 'message',
      data: JSON.stringify({
        type: 'STATUS_UPDATE',
        payload: {
          id: project.id,
          status: nextStatus,
        },
      }),
    });
  }

  disconnect() {
    if (this.openTimerId !== null) {
      window.clearTimeout(this.openTimerId);
      this.openTimerId = null;
    }

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.isConnected) {
      this.isConnected = false;
      this.onclose?.({ type: 'close' });
    }
  }
}
