"use client";

import { useSyncExternalStore } from "react";

export type ActionResult<Value> = { ok: true; value: Value } | { ok: false; error: string };

export function failure(error: string): ActionResult<never> {
  return { ok: false, error };
}

export function success<Value>(value: Value): ActionResult<Value> {
  return { ok: true, value };
}

export function createMockStore<State>(key: string, initial: State, isSnapshot: (value: unknown) => value is State) {
  const changeEvent = `${key}:change`;
  let cachedRaw: string | null = null;
  let snapshot = initial;

  function getSnapshot() {
    try {
      const raw = localStorage.getItem(key);
      if (raw === cachedRaw) return snapshot;
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      snapshot = isSnapshot(parsed) ? parsed : initial;
      cachedRaw = raw;
      return snapshot;
    } catch {
      return initial;
    }
  }

  function subscribe(listener: () => void) {
    function onStorage(event: StorageEvent) {
      if (event.key === key || event.key === null) listener();
    }
    window.addEventListener(changeEvent, listener);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(changeEvent, listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function useSnapshot() {
    return useSyncExternalStore(subscribe, getSnapshot, () => initial);
  }

  async function mutate<Value>(update: (current: State) => ActionResult<{ next: State; value: Value }>): Promise<ActionResult<Value>> {
    function commit(): ActionResult<Value> {
      const result = update(getSnapshot());
      if (!result.ok) return result;
      try {
        localStorage.setItem(key, JSON.stringify(result.value.next));
      } catch {
        return failure("This browser couldn’t save that change. Check that site storage is available and try again.");
      }
      window.dispatchEvent(new Event(changeEvent));
      return success(result.value.value);
    }
    return navigator.locks ? navigator.locks.request(key, commit) : commit();
  }

  return { useSnapshot, mutate };
}

export function newId() {
  return crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)),
    (byte) => byte.toString(16).padStart(2, "0"),
  ).join("");
}
