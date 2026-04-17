import type { NPCEmotion } from './character';

export type SceneType =
  | 'dialogue'
  | 'narration'
  | 'choice'
  | 'combat_trigger'
  | 'transition'
  | 'cutscene';

export interface DialogueLine {
  speakerId: string;
  text: string;
  emotion?: NPCEmotion;
  portraitSide?: 'left' | 'right';
}

export type ChoiceEffectType =
  | 'set_flag'
  | 'add_relationship'
  | 'remove_relationship'
  | 'give_item'
  | 'trigger_combat'
  | 'change_location'
  | 'start_scene';

export interface ChoiceEffect {
  type: ChoiceEffectType;
  target: string;
  value: string | number | boolean;
}

export interface Choice {
  id: string;
  text: string;
  nextSceneId: string;
  requiresFlag?: string;
  requiresRelationship?: {
    npcId: string;
    minScore: number;
  };
  effects?: ChoiceEffect[];
}

export interface Scene {
  id: string;
  type: SceneType;
  locationId: string;
  backgroundKey: string;
  lines: DialogueLine[];
  choices?: Choice[];
  nextSceneId?: string;
  combatEnemyId?: string;
  requiredFlags?: Record<string, boolean | number | string>;
  affinityChanges?: Record<string, number>;
  onEnterEffects?: ChoiceEffect[];
}

export type SceneRegistry = Record<string, Scene>;
