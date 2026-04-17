export type Gender = 'male' | 'female';
export type HairStyle = 'short' | 'long' | 'spiky' | 'braided' | 'shaved' | 'ponytail';
export type HairColor = 'black' | 'brown' | 'pink' | 'white' | 'red' | 'blonde' | 'blue';
export type EyeColor = 'brown' | 'black' | 'blue' | 'green' | 'red' | 'gold' | 'heterochromia';
export type SkinTone = 'fair' | 'light' | 'medium' | 'tan' | 'dark' | 'deep';
export type HeightCategory = 'short' | 'average' | 'tall';
export type StyleType = 'casual' | 'uniform' | 'traditional' | 'streetwear' | 'formal';

export interface Appearance {
  gender: Gender;
  hairStyle: HairStyle;
  hairColor: HairColor;
  eyeColor: EyeColor;
  skinTone: SkinTone;
  height: HeightCategory;
  style: StyleType;
}

export interface Stats {
  hp: number;
  maxHp: number;
  cursedEnergy: number;
  maxCursedEnergy: number;
  strength: number;
  speed: number;
  technique: number;
  perception: number;
  endurance: number;
}

export type SorcererGrade =
  | 'Special Grade'
  | 'Grade 1'
  | 'Semi-Grade 1'
  | 'Grade 2'
  | 'Grade 3'
  | 'Grade 4'
  | 'Ungraded';

export interface Progression {
  level: number;
  experience: number;
  experienceToNext: number;
  grade: SorcererGrade;
  statPoints: number;
}

export type StatusEffectType =
  | 'burned'
  | 'poisoned'
  | 'stunned'
  | 'cursed'
  | 'black_flash_ready'
  | 'domain_amplified'
  | 'binding_vow_active';

export interface StatusEffect {
  type: StatusEffectType;
  duration: number;
  magnitude: number;
}

export interface PlayerCharacter {
  id: 'player';
  name: string;
  appearance: Appearance;
  stats: Stats;
  progression: Progression;
  weaponId: string;
  techniqueIds: string[];
  activeTechniqueId: string;
  animalCompanionIds: string[];
  activeAnimalId: string | null;
  statusEffects: StatusEffect[];
  unlockedLocations: string[];
  completedSceneIds: string[];
  flags: Record<string, boolean | number | string>;
}

export type NPCFaction = 'jujutsu_high' | 'cursed_spirits' | 'zenin_clan' | 'other';
export type NPCEmotion = 'neutral' | 'happy' | 'angry' | 'sad' | 'serious' | 'smiling' | 'surprised' | 'blushing';

export interface NPCCharacter {
  id: string;
  name: string;
  title: string;
  faction: NPCFaction;
  gradeLevel: SorcererGrade;
  defaultEmotion: NPCEmotion;
  bio: string;
  dialogueTreeIds: string[];
  isRomanceable: boolean;
  combatStats?: Stats;
  color: string;
}
