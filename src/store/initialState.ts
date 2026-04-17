import type { GameState } from '../types';

export const initialState: GameState = {
  screen: 'title',
  player: null,
  relationships: {},
  inventory: {
    equippedWeaponId: '',
    items: [],
    cursedTools: [],
  },
  animals: [],
  combat: null,
  currentSceneId: null,
  currentLocationId: 'tokyo_jujutsu_high',
  dialogueLineIndex: 0,
  dialogueHistory: [],
  saveSlots: [],
  settings: {
    textSpeed: 'normal',
    autoAdvance: false,
    volume: 80,
  },
  characterCreation: {
    step: 1,
    name: '',
    gender: 'male',
    appearance: {},
    weaponId: '',
    techniqueId: '',
  },
  blackFlashActive: false,
  pendingCombatEnemyId: null,
};
