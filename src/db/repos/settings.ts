import { db } from '../schema';
import { DEFAULT_SETTINGS, type Settings } from '../types';

/** Früheres Ziel fürs zweite Jahr. Die Regel wurde auf 120 Tage geändert. */
const LEGACY_SECOND_YEAR_TARGET = 88;

export async function getSettings(): Promise<Settings> {
  const stored = (await db.meta.get('settings')) ?? DEFAULT_SETTINGS;
  // Gespeicherte Einstellungen und alte Backups enthalten evtl. noch 88 Tage.
  if (stored.targetDays === LEGACY_SECOND_YEAR_TARGET) return { ...stored, targetDays: DEFAULT_SETTINGS.targetDays };
  return stored;
}

export async function updateSettings(patch: Partial<Omit<Settings, 'key'>>): Promise<void> {
  const current = await getSettings();
  await db.meta.put({ ...current, ...patch, key: 'settings' });
}
