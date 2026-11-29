/**
 * localStorage wrapper. Every access is wrapped in try/catch so the game keeps
 * working when storage is blocked (private modes, strict privacy settings).
 * When storage is unavailable, values live in memory for the current page only.
 */
const memory = new Map<string, string>();
let blocked = false;

function backend(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

export function getItem(key: string): string | null {
  const store = backend();
  if (store) {
    try {
      return store.getItem(key);
    } catch {
      blocked = true;
    }
  }
  return memory.get(key) ?? null;
}

export function setItem(key: string, value: string): void {
  const store = backend();
  if (store) {
    try {
      store.setItem(key, value);
      return;
    } catch {
      blocked = true;
    }
  } else {
    blocked = true;
  }
  memory.set(key, value);
}

export function removeItem(key: string): void {
  memory.delete(key);
  const store = backend();
  if (!store) return;
  try {
    store.removeItem(key);
  } catch {
    blocked = true;
  }
}

export function getJSON<T>(key: string): T | null {
  const raw = getItem(key);
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setJSON(key: string, value: unknown): void {
  setItem(key, JSON.stringify(value));
}

/** True once a read or write failed, meaning progress will not survive a reload. */
export function isStorageBlocked(): boolean {
  if (!blocked) {
    const store = backend();
    if (!store) return true;
    try {
      const probe = '__sh_probe__';
      store.setItem(probe, '1');
      store.removeItem(probe);
    } catch {
      blocked = true;
    }
  }
  return blocked;
}

/** Test helper: forget in-memory fallbacks and the blocked flag. */
export function resetStorageForTests(): void {
  memory.clear();
  blocked = false;
}
