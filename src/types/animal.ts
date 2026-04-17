export type AnimalSpecies =
  | 'black_cat'
  | 'wolf'
  | 'eagle'
  | 'fox'
  | 'white_tiger'
  | 'cursed_dragon';

export type AnimalAbility =
  | 'distract'
  | 'scout'
  | 'heal'
  | 'pounce'
  | 'cursed_breath'
  | 'tracking';

export interface AnimalCompanion {
  id: string;
  species: AnimalSpecies;
  name: string;
  bondLevel: number;
  ability: AnimalAbility;
  abilityCooldown: number;
  description: string;
  adoptionSceneId: string;
  flavorText: string;
  baseAbilityPower: number;
  emoji: string;
}

export interface AnimalTemplate {
  species: AnimalSpecies;
  defaultName: string;
  ability: AnimalAbility;
  abilityCooldown: number;
  description: string;
  adoptionSceneId: string;
  flavorText: string;
  baseAbilityPower: number;
  emoji: string;
}
