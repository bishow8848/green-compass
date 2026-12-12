/**
 * The trip page's route map loads once it is scrolled near. Whoever needs it
 * before then (the admin PDF export, which captures the whole page) asks here.
 */
let wanted = false;
const listeners = new Set<() => void>();

export function wantRouteMap(): void {
  wanted = true;
  listeners.forEach((listener) => listener());
}

/** Calls back once the map is wanted: now, if it already is. Returns an unsubscribe. */
export function onRouteMapWanted(listener: () => void): () => void {
  if (wanted) listener();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
