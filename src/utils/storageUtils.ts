const STORAGE_KEY = 'mindgarden_v1';

export const saveToStorage = <T>(data: T): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Failed to save game state:', e);
  }
};

export const loadFromStorage = <T>(defaultValue: T): T => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultValue;
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch (e) {
    console.warn('Failed to load game state:', e);
    return defaultValue;
  }
};

export const clearStorage = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
