import type { Stats, StatusEffectType } from './character';

export type CombatActionType =
  | 'basic_attack'
  | 'cursed_technique'
  | 'black_flash_attempt'
  | 'use_item'
  | 'call_animal'
  | 'flee';

export interface CombatAction {
  type: CombatActionType;
  techniqueId?: string;
  itemId?: string;
}

export interface CombatResult {
  damage: number;
  isCritical: boolean;
  isBlackFlash: boolean;
  statusApplied?: StatusEffectType;
  narrative: string;
  ceUsed: number;
  targetIsPlayer: boolean;
}

export type EnemyType = 'cursed_spirit' | 'sorcerer' | 'special_grade_curse' | 'curse_user';

export interface Enemy {
  id: string;
  name: string;
  type: EnemyType;
  stats: Stats;
  techniqueIds: string[];
  weaknesses: string[];
  dropItemIds: string[];
  experienceReward: number;
  narrativeIntro: string;
  color: string;
  description: string;
}

export type CombatPhase =
  | 'player_turn'
  | 'enemy_turn'
  | 'technique_select'
  | 'resolving'
  | 'victory'
  | 'defeat'
  | 'fled';

export interface CombatLogEntry {
  turn: number;
  actor: 'player' | 'enemy' | 'animal' | 'system';
  text: string;
  isDamage: boolean;
  isBlackFlash: boolean;
}

export interface CombatState {
  phase: CombatPhase;
  enemy: Enemy;
  playerHpSnapshot: number;
  enemyHp: number;
  enemyMaxHp: number;
  turn: number;
  log: CombatLogEntry[];
  animalAssisting: boolean;
  animalCooldown: number;
  techniqueCooldowns: Record<string, number>;
  isBlackFlashActive: boolean;
  playerStatusEffects: import('./character').StatusEffect[];
}
