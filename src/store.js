/* Tiny global store backed by localStorage. Same key/shape as v1, so existing progress carries over. */
import { useSyncExternalStore, useEffect, useState } from "react";
import { defaultState } from "./logic.js";

export const STORE_KEY = "liuk.v1";

export function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (s && s.version === 1) {
      const d = defaultState();
      return { ...d, ...s, settings: { ...d.settings, ...(s.settings || {}) }, profile: { ...d.profile, ...(s.profile || {}) } };
    }
  } catch { /* corrupt data – start fresh */ }
  return defaultState();
}

let state = loadState();
let version = 0;
const listeners = new Set();

export const getState = () => state;

/** Mutate the state inside fn, then persist and re-render. */
export function update(fn) {
  fn(state);
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
  version++;
  listeners.forEach((l) => l());
}
export function replaceState(next) { state = next; update(() => {}); }

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
/** Returns the (mutable) state and re-renders on every update. */
export function useStore() {
  useSyncExternalStore(subscribe, () => version);
  return state;
}

/** Hash router: "#/day/2" -> ["day", "2"] */
export function useRoute() {
  const read = () => (location.hash.replace(/^#\/?/, "") || "").split("/");
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const on = () => { setParts(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return parts;
}
export const go = (h) => { location.hash = h; };
