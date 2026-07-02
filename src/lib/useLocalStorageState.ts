"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(key: string) {
  return (callback: () => void) => {
    const eventName = `local-storage:${key}`;
    window.addEventListener(eventName, callback);
    return () => window.removeEventListener(eventName, callback);
  };
}

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const getSnapshot = useCallback(() => {
    return window.localStorage.getItem(key);
  }, [key]);

  const getServerSnapshot = useCallback(() => null, []);

  const raw = useSyncExternalStore(subscribe(key), getSnapshot, getServerSnapshot);

  const value: T = raw ? (JSON.parse(raw) as T) : initialValue;

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const stored = window.localStorage.getItem(key);
      const prev = stored ? (JSON.parse(stored) as T) : initialValue;
      const next = typeof updater === "function" ? (updater as (p: T) => T)(prev) : updater;
      window.localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(`local-storage:${key}`));
    },
    [key, initialValue]
  );

  return [value, setValue] as const;
}
