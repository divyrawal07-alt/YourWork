import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MockSocket } from '../services/mockSocket';
import {
  clearHighlight,
  dismissToast,
  setSocketLive,
  updateProjectStatus,
} from '../features/projects/projectsSlice';
import { selectProjects } from '../features/projects/selectors';

const HIGHLIGHT_DURATION_MS = 2200;
const TOAST_DURATION_MS = 3800;

export function useProjectSocket() {
  const dispatch = useDispatch();
  const projects = useSelector(selectProjects);

  // Keep latest projects in a ref so the socket reads current state without reconnecting
  const projectsRef = useRef(projects);
  projectsRef.current = projects;

  useEffect(() => {
    let highlightTimerId = null;
    let toastTimerId = null;

    const socket = new MockSocket({
      getProjects: () => projectsRef.current,
    });

    socket.onopen = () => {
      dispatch(setSocketLive(true));
    };

    socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message?.type !== 'STATUS_UPDATE' || !message.payload) return;

        const { id, status } = message.payload;
        dispatch(updateProjectStatus({ id, status }));

        if (highlightTimerId) window.clearTimeout(highlightTimerId);
        highlightTimerId = window.setTimeout(() => {
          dispatch(clearHighlight(id));
        }, HIGHLIGHT_DURATION_MS);

        if (toastTimerId) window.clearTimeout(toastTimerId);
        toastTimerId = window.setTimeout(() => {
          dispatch(dismissToast());
        }, TOAST_DURATION_MS);
      } catch {
        // Ignore malformed socket payloads
      }
    };

    socket.onclose = () => {
      dispatch(setSocketLive(false));
    };

    socket.connect();

    return () => {
      if (highlightTimerId) window.clearTimeout(highlightTimerId);
      if (toastTimerId) window.clearTimeout(toastTimerId);
      socket.disconnect();
      dispatch(setSocketLive(false));
    };
  }, [dispatch]);
}
