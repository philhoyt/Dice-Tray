const HISTORY_KEY = 'rollHistory';

// Saved roll history, or an empty list when nothing is stored or the stored value is unreadable.
export const loadHistory = (storage = window.localStorage) => {
  const saved = storage.getItem(HISTORY_KEY);
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
