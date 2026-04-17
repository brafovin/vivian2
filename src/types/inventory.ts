import type { Stats } from './character';

export type WeaponCategory = 'blade' | 'blunt' | 'ranged' | 'chain' | 'unarmed';

export interface Weapon {
  id: string;
  name: string;
  category: WeaponCategory;
  baseDamage: number;
  ceMultiplier: number;
  speedModifier: number;
  description: string;
  flavorText: string;
  emoji: string;
}

export interface CursedTechnique {
  id: string;
  name: string;
  description: string;
  basePower: number;
  ceCost: number;
  statusEffect?: import('./character').StatusEffectType;
  cooldownTurns: number;
  unlockCondition: 'starter' | string;
  narrativeTexts: string[];
  emoji: string;
}

export type ItemType = 'consumable' | 'key_item' | 'cursed_tool';

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  effect?: {
    stat: keyof Stats;
    amount: number;
  };
  description: string;
  quantity: number;
  emoji: string;
}

export interface InventoryState {
  equippedWeaponId: string;
  items: Item[];
  cursedTools: string[];
}
