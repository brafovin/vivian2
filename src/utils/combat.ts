import type { Stats, CombatAction, CombatResult, Enemy } from '../types';
import { techniqueById } from '../data/cursedTechniques';
import { weaponById } from '../data/weapons';

export function rollDamage(
  action: CombatAction,
  playerStats: Stats,
  _enemy: Enemy,
  weaponId: string,
): CombatResult {
  const weapon = weaponById(weaponId);
  const ceRatio = playerStats.cursedEnergy / Math.max(1, playerStats.maxCursedEnergy);

  let baseDamage = (weapon?.baseDamage ?? 12) + playerStats.strength * 0.4;
  let ceUsed = 5;
  let narrative = '';
  let statusApplied: CombatResult['statusApplied'] = undefined;

  if (action.type === 'cursed_technique' && action.techniqueId) {
    const technique = techniqueById(action.techniqueId);
    if (technique) {
      baseDamage = technique.basePower + playerStats.technique * 0.6 * ceRatio;
      ceUsed = technique.ceCost;
      statusApplied = technique.statusEffect;
      narrative = technique.narrativeTexts[Math.floor(Math.random() * technique.narrativeTexts.length)];
    }
  }

  const critChance = 0.05 + playerStats.perception * 0.01;
  const isCritical = Math.random() < critChance;
  if (isCritical) baseDamage *= 1.5;

  const isBlackFlash = action.type === 'black_flash_attempt'
    ? Math.random() < 0.25
    : Math.random() < 0.08;

  if (isBlackFlash) {
    baseDamage *= 4;
    narrative = blackFlashNarratives[Math.floor(Math.random() * blackFlashNarratives.length)];
  } else if (!narrative) {
    if (action.type === 'basic_attack') {
      narrative = basicAttackNarratives[Math.floor(Math.random() * basicAttackNarratives.length)];
    } else if (action.type === 'black_flash_attempt') {
      narrative = 'You attempt Black Flash — the timing was off. A strong blow lands instead.';
    }
  }

  const variance = 0.85 + Math.random() * 0.3;
  const finalDamage = Math.max(1, Math.round(baseDamage * variance));

  return {
    damage: finalDamage,
    isCritical,
    isBlackFlash,
    statusApplied,
    narrative,
    ceUsed,
    targetIsPlayer: false,
  };
}

export function rollEnemyDamage(enemy: Enemy, playerStats: Stats, turn: number): CombatResult {
  const hp = playerStats.hp;
  const maxHp = playerStats.maxHp;
  const isLowHealth = hp / maxHp < 0.5;

  let baseDamage = enemy.stats.strength * 0.7;
  if (isLowHealth || turn % 3 === 0) {
    baseDamage *= 1.4;
  }

  const dodge = 0.05 + playerStats.speed * 0.005;
  if (Math.random() < dodge) {
    return {
      damage: 0,
      isCritical: false,
      isBlackFlash: false,
      narrative: `You dodge ${enemy.name}'s attack!`,
      ceUsed: 0,
      targetIsPlayer: true,
    };
  }

  const variance = 0.8 + Math.random() * 0.4;
  const finalDamage = Math.max(1, Math.round(baseDamage * variance));

  const narratives = [
    `${enemy.name} strikes with cursed energy!`,
    `${enemy.name} launches a vicious attack!`,
    `${enemy.name} channels its cursed technique — a blast of dark energy!`,
    `${enemy.name} tears through your defenses!`,
  ];

  return {
    damage: finalDamage,
    isCritical: false,
    isBlackFlash: false,
    narrative: narratives[Math.floor(Math.random() * narratives.length)],
    ceUsed: 0,
    targetIsPlayer: true,
  };
}

export function animalAbilityResult(
  ability: import('../types').AnimalAbility,
  basePower: number,
  enemyName: string,
): { narrative: string; healAmount: number; damage: number; distracted: boolean } {
  switch (ability) {
    case 'distract':
      return { narrative: `Your companion distracts ${enemyName} — it misses next turn!`, healAmount: 0, damage: 0, distracted: true };
    case 'pounce':
      return { narrative: `Your companion pounces on ${enemyName}!`, healAmount: 0, damage: basePower, distracted: false };
    case 'heal':
      return { narrative: `Your companion channels positive energy to heal you!`, healAmount: basePower, damage: 0, distracted: false };
    case 'cursed_breath':
      return { narrative: `Your dragon companion breathes cursed energy at ${enemyName}!`, healAmount: 0, damage: basePower, distracted: false };
    case 'scout':
      return { narrative: `Your eagle scouted ${enemyName}'s weakness! Your next attack is amplified!`, healAmount: 0, damage: 0, distracted: false };
    case 'tracking':
      return { narrative: `Your fox tracked a hidden weakness in ${enemyName}!`, healAmount: 0, damage: 0, distracted: false };
  }
}

const blackFlashNarratives = [
  'BLACK FLASH — the world dims as your strike tears space itself!',
  'The cursed energy and impact align perfectly — BLACK FLASH erupts!',
  'In this moment of perfect clarity — BLACK FLASH!',
  'Time itself seems to pause as BLACK FLASH tears through your opponent!',
];

const basicAttackNarratives = [
  'You channel cursed energy into your weapon and strike hard!',
  'A swift, decisive blow lands true!',
  'You close the distance and deliver a powerful strike!',
  'Your weapon, infused with cursed energy, tears through the enemy\'s defenses!',
];
