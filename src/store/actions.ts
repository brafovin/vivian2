import type {
  GameScreen, Gender, Appearance, CombatAction,
} from '../types';

export type GameAction =
  // Navigation
  | { type: 'NAVIGATE_TO_SCREEN'; payload: GameScreen }
  | { type: 'NAVIGATE_TO_LOCATION'; payload: string }

  // Character Creation
  | { type: 'SET_CREATION_STEP'; payload: 1 | 2 | 3 | 4 | 5 }
  | { type: 'UPDATE_CREATION_NAME'; payload: string }
  | { type: 'UPDATE_CREATION_GENDER'; payload: Gender }
  | { type: 'UPDATE_CREATION_APPEARANCE'; payload: Partial<Appearance> }
  | { type: 'UPDATE_CREATION_WEAPON'; payload: string }
  | { type: 'UPDATE_CREATION_TECHNIQUE'; payload: string }
  | { type: 'FINALIZE_CHARACTER' }

  // Story / Dialogue
  | { type: 'START_SCENE'; payload: string }
  | { type: 'ADVANCE_DIALOGUE_LINE' }
  | { type: 'MAKE_CHOICE'; payload: string }
  | { type: 'SET_FLAG'; payload: { key: string; value: boolean | number | string } }
  | { type: 'COMPLETE_SCENE'; payload: string }

  // Combat
  | { type: 'INITIATE_COMBAT'; payload: string }
  | { type: 'PLAYER_COMBAT_ACTION'; payload: CombatAction }
  | { type: 'ENEMY_TAKE_TURN' }
  | { type: 'END_COMBAT'; payload: 'victory' | 'defeat' | 'fled' }
  | { type: 'SET_BLACK_FLASH_ACTIVE'; payload: boolean }

  // Relationships
  | { type: 'UPDATE_RELATIONSHIP_SCORE'; payload: { npcId: string; delta: number } }
  | { type: 'SET_RIVAL'; payload: string }
  | { type: 'SET_ENEMY_NPC'; payload: string }
  | { type: 'TRIGGER_ROMANCE'; payload: string }
  | { type: 'COMPLETE_CONFESSION'; payload: string }

  // Progression
  | { type: 'AWARD_EXPERIENCE'; payload: number }
  | { type: 'LEVEL_UP' }
  | { type: 'SPEND_STAT_POINT'; payload: { stat: string; amount: number } }
  | { type: 'UNLOCK_TECHNIQUE'; payload: string }

  // Animals
  | { type: 'ADOPT_ANIMAL'; payload: { species: import('../types').AnimalSpecies; name: string } }
  | { type: 'NAME_ANIMAL'; payload: { animalId: string; name: string } }
  | { type: 'USE_ANIMAL_ABILITY' }
  | { type: 'INCREASE_ANIMAL_BOND'; payload: string }

  // Inventory
  | { type: 'EQUIP_WEAPON'; payload: string }
  | { type: 'ADD_ITEM'; payload: import('../types').Item }
  | { type: 'USE_ITEM'; payload: string }
  | { type: 'REMOVE_ITEM'; payload: string }

  // Save / Load
  | { type: 'SAVE_GAME'; payload: number }
  | { type: 'LOAD_GAME'; payload: number }
  | { type: 'DELETE_SAVE'; payload: number }

  // Settings
  | { type: 'UPDATE_SETTINGS'; payload: Partial<import('../types').GameSettings> };
