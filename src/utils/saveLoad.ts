import type { GameState, SaveSlot } from '../types';

const AUTOSAVE_KEY = 'jjk_autosave';
const SAVE_KEY = (slot: number) => `jjk_save_slot_${slot}`;
const VERSION = 1;

interface SaveData {
  version: number;
  state: Omit<GameState, 'saveSlots'>;
}

export function saveGame(state: GameState, slot: number): void {
  const { saveSlots: _slots, ...snap } = state;
  const data: SaveData = { version: VERSION, state: snap };
  try {
    localStorage.setItem(SAVE_KEY(slot), JSON.stringify(data));
  } catch {
    // Storage full
  }
}

export function loadGame(slot: number): Omit<GameState, 'saveSlots'> | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY(slot));
    if (!raw) return null;
    const data: SaveData = JSON.parse(raw);
    if (data.version !== VERSION) return null;
    return data.state;
  } catch {
    return null;
  }
}

export function autoSave(state: GameState): void {
  const { saveSlots: _slots, ...snap } = state;
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ version: VERSION, state: snap }));
  } catch {
    // ignore
  }
}

export function getSaveSlotMeta(slots: number[]): (SaveSlot | null)[] {
  return slots.map(slot => {
    try {
      const raw = localStorage.getItem(SAVE_KEY(slot));
      if (!raw) return null;
      const data: SaveData = JSON.parse(raw);
      const snap = data.state;
      return {
        slotId: slot,
        timestamp: new Date().toISOString(),
        playerName: snap.player?.name ?? 'Unknown',
        level: snap.player?.progression.level ?? 1,
        locationId: snap.currentLocationId,
        snapshot: snap,
      } as SaveSlot;
    } catch {
      return null;
    }
  });
}

export function deleteSave(slot: number): void {
  localStorage.removeItem(SAVE_KEY(slot));
}
