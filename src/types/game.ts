import type { PlayerCharacter, Appearance, Gender } from './character';
import type { CombatState } from './combat';
import type { DialogueLine } from './story';
import type { RelationshipState } from './relationship';
import type { AnimalCompanion } from './animal';
import type { InventoryState } from './inventory';

export type GameScreen =
  | 'title'
  | 'character_creation'
  | 'world_map'
  | 'dialogue'
  | 'combat'
  | 'relationship_hub'
  | 'animal_hub'
  | 'inventory'
  | 'load_game';

export interface SaveSlot {
  slotId: number;
  timestamp: string;
  playerName: string;
  level: number;
  locationId: string;
  snapshot: Omit<GameState, 'saveSlots'>;
}

export interface GameSettings {
  textSpeed: 'slow' | 'normal' | 'fast' | 'instant';
  autoAdvance: boolean;
  volume: number;
}

export interface CharacterCreationDraft {
  step: 1 | 2 | 3 | 4 | 5;
  name: string;
  gender: Gender;
  appearance: Partial<Appearance>;
  weaponId: string;
  techniqueId: string;
}

export interface GameState {
  screen: GameScreen;
  player: PlayerCharacter | null;
  relationships: RelationshipState;
  inventory: InventoryState;
  animals: AnimalCompanion[];
  combat: CombatState | null;
  currentSceneId: string | null;
  currentLocationId: string;
  dialogueLineIndex: number;
  dialogueHistory: DialogueLine[];
  saveSlots: SaveSlot[];
  settings: GameSettings;
  characterCreation: CharacterCreationDraft;
  blackFlashActive: boolean;
  pendingCombatEnemyId: string | null;
}
