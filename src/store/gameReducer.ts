import type { GameState, PlayerCharacter, Stats, CombatState } from '../types';
import type { GameAction } from './actions';
import { initialState } from './initialState';
import { sceneById } from '../data/scenes';
import { enemyById } from '../data/enemies';
import { defaultRelationship, allNpcIds } from '../data/characters';
import { animalTemplates } from '../data/animals';
import { rollDamage, rollEnemyDamage, animalAbilityResult } from '../utils/combat';
import { checkLevelUp, statGrowthOnLevelUp, gradeFlags } from '../utils/progression';
import { scoreTier } from '../types/relationship';
import { saveGame, loadGame, deleteSave } from '../utils/saveLoad';

function buildInitialRelationships() {
  const rels: GameState['relationships'] = {};
  allNpcIds.forEach(id => { rels[id] = defaultRelationship(id); });
  return rels;
}

function buildInitialStats(_weaponId: string): Stats {
  return {
    hp: 120,
    maxHp: 120,
    cursedEnergy: 100,
    maxCursedEnergy: 100,
    strength: 15,
    speed: 12,
    technique: 14,
    perception: 10,
    endurance: 10,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    // ─── Navigation ─────────────────────────────────────────────────────────
    case 'NAVIGATE_TO_SCREEN':
      return { ...state, screen: action.payload };

    case 'NAVIGATE_TO_LOCATION':
      return { ...state, currentLocationId: action.payload, currentSceneId: null };

    // ─── Character Creation ─────────────────────────────────────────────────
    case 'SET_CREATION_STEP':
      return { ...state, characterCreation: { ...state.characterCreation, step: action.payload } };

    case 'UPDATE_CREATION_NAME':
      return { ...state, characterCreation: { ...state.characterCreation, name: action.payload } };

    case 'UPDATE_CREATION_GENDER':
      return { ...state, characterCreation: { ...state.characterCreation, gender: action.payload } };

    case 'UPDATE_CREATION_APPEARANCE':
      return {
        ...state,
        characterCreation: {
          ...state.characterCreation,
          appearance: { ...state.characterCreation.appearance, ...action.payload },
        },
      };

    case 'UPDATE_CREATION_WEAPON':
      return { ...state, characterCreation: { ...state.characterCreation, weaponId: action.payload } };

    case 'UPDATE_CREATION_TECHNIQUE':
      return { ...state, characterCreation: { ...state.characterCreation, techniqueId: action.payload } };

    case 'FINALIZE_CHARACTER': {
      const { name, gender, appearance, weaponId, techniqueId } = state.characterCreation;
      const stats = buildInitialStats(weaponId);
      const player: PlayerCharacter = {
        id: 'player',
        name: name || 'Sorcerer',
        appearance: {
          gender,
          hairStyle: appearance.hairStyle || 'short',
          hairColor: appearance.hairColor || 'black',
          eyeColor: appearance.eyeColor || 'brown',
          skinTone: appearance.skinTone || 'medium',
          height: appearance.height || 'average',
          style: appearance.style || 'uniform',
        },
        stats,
        progression: {
          level: 1,
          experience: 0,
          experienceToNext: 100,
          grade: 'Ungraded',
          statPoints: 0,
        },
        weaponId,
        techniqueIds: [techniqueId],
        activeTechniqueId: techniqueId,
        animalCompanionIds: [],
        activeAnimalId: null,
        statusEffects: [],
        unlockedLocations: ['tokyo_jujutsu_high', 'forest_outskirts'],
        completedSceneIds: [],
        flags: {},
      };
      return {
        ...state,
        player,
        relationships: buildInitialRelationships(),
        inventory: { equippedWeaponId: weaponId, items: [], cursedTools: [] },
        screen: 'dialogue',
        currentSceneId: 'prologue_001',
        dialogueLineIndex: 0,
      };
    }

    // ─── Story / Dialogue ────────────────────────────────────────────────────
    case 'START_SCENE': {
      const scene = sceneById(action.payload);
      if (!scene) return state;
      let newState: GameState = {
        ...state,
        currentSceneId: action.payload,
        screen: 'dialogue' as const,
        dialogueLineIndex: 0,
      };
      // Apply onEnterEffects
      if (scene.onEnterEffects) {
        newState = applyEffects(newState, scene.onEnterEffects);
      }
      // Apply auto affinityChanges
      if (scene.affinityChanges) {
        newState = applyAffinityChanges(newState, scene.affinityChanges);
      }
      return newState;
    }

    case 'ADVANCE_DIALOGUE_LINE': {
      if (!state.currentSceneId) return state;
      const scene = sceneById(state.currentSceneId);
      if (!scene) return state;
      const nextIndex = state.dialogueLineIndex + 1;
      if (nextIndex < scene.lines.length) {
        return { ...state, dialogueLineIndex: nextIndex };
      }
      // Reached end of lines
      if (!scene.choices || scene.choices.length === 0) {
        // Auto-advance
        if (scene.nextSceneId === 'world_map_open') {
          return { ...state, screen: 'world_map', currentSceneId: null, dialogueLineIndex: 0 };
        }
        if (scene.type === 'combat_trigger' && scene.combatEnemyId) {
          return initiateCombat(state, scene.combatEnemyId, scene.nextSceneId || null);
        }
        if (scene.nextSceneId) {
          const nextScene = sceneById(scene.nextSceneId);
          if (!nextScene) return { ...state, screen: 'world_map' };
          let newState: GameState = { ...state, currentSceneId: scene.nextSceneId, dialogueLineIndex: 0 };
          if (nextScene.onEnterEffects) newState = applyEffects(newState, nextScene.onEnterEffects);
          if (nextScene.affinityChanges) newState = applyAffinityChanges(newState, nextScene.affinityChanges);
          return newState;
        }
        return { ...state, screen: 'world_map' };
      }
      return { ...state, dialogueLineIndex: nextIndex };
    }

    case 'MAKE_CHOICE': {
      if (!state.currentSceneId) return state;
      const scene = sceneById(state.currentSceneId);
      if (!scene?.choices) return state;
      const choice = scene.choices.find(c => c.id === action.payload);
      if (!choice) return state;
      let newState: GameState = state;
      if (choice.effects) newState = applyEffects(newState, choice.effects);
      if (choice.nextSceneId === 'world_map_open') {
        return { ...newState, screen: 'world_map', currentSceneId: null };
      }
      const nextScene = sceneById(choice.nextSceneId);
      if (nextScene?.type === 'combat_trigger' && nextScene.combatEnemyId) {
        return initiateCombat(newState, nextScene.combatEnemyId, nextScene.nextSceneId || null);
      }
      newState = { ...newState, currentSceneId: choice.nextSceneId, dialogueLineIndex: 0 };
      if (nextScene?.onEnterEffects) newState = applyEffects(newState, nextScene.onEnterEffects);
      if (nextScene?.affinityChanges) newState = applyAffinityChanges(newState, nextScene.affinityChanges);
      return newState;
    }

    case 'SET_FLAG': {
      if (!state.player) return state;
      return {
        ...state,
        player: {
          ...state.player,
          flags: { ...state.player.flags, [action.payload.key]: action.payload.value },
        },
      };
    }

    // ─── Combat ──────────────────────────────────────────────────────────────
    case 'INITIATE_COMBAT': {
      return initiateCombat(state, action.payload, null);
    }

    case 'PLAYER_COMBAT_ACTION': {
      if (!state.combat || !state.player) return state;
      if (state.combat.phase !== 'player_turn') return state;

      if (action.payload.type === 'flee') {
        const flees = Math.random() < 0.4;
        if (flees) {
          return { ...state, combat: { ...state.combat, phase: 'fled' } };
        }
        const log = [...state.combat.log, {
          turn: state.combat.turn, actor: 'system' as const,
          text: 'You tried to flee but couldn\'t escape!', isDamage: false, isBlackFlash: false,
        }];
        return { ...state, combat: { ...state.combat, log, phase: 'enemy_turn' } };
      }

      if (action.payload.type === 'use_item') {
        // handle item use
        return handleItemUse(state, action.payload.itemId ?? '');
      }

      if (action.payload.type === 'call_animal') {
        return handleAnimalAbility(state);
      }

      const result = rollDamage(action.payload, state.player.stats, state.combat.enemy, state.player.weaponId);
      const ceAvailable = state.player.stats.cursedEnergy >= result.ceUsed;
      if (!ceAvailable && action.payload.type === 'cursed_technique') {
        const log = [...state.combat.log, {
          turn: state.combat.turn, actor: 'system' as const,
          text: 'Not enough cursed energy!', isDamage: false, isBlackFlash: false,
        }];
        return { ...state, combat: { ...state.combat, log } };
      }

      const newEnemyHp = Math.max(0, state.combat.enemyHp - result.damage);
      const newCE = Math.max(0, state.player.stats.cursedEnergy - result.ceUsed);
      const log = [...state.combat.log, {
        turn: state.combat.turn,
        actor: 'player' as const,
        text: result.isBlackFlash
          ? `⚡ BLACK FLASH! ${result.narrative} (${result.damage} dmg!)`
          : result.isCritical
          ? `💥 Critical! ${result.narrative} (${result.damage} dmg)`
          : `${result.narrative} (${result.damage} dmg)`,
        isDamage: true,
        isBlackFlash: result.isBlackFlash,
      }];

      const updatedPlayer = {
        ...state.player,
        stats: { ...state.player.stats, cursedEnergy: newCE },
      };

      if (newEnemyHp <= 0) {
        return {
          ...state,
          player: updatedPlayer,
          combat: { ...state.combat, enemyHp: 0, phase: 'victory', log },
          blackFlashActive: result.isBlackFlash,
        };
      }

      return {
        ...state,
        player: updatedPlayer,
        combat: { ...state.combat, enemyHp: newEnemyHp, phase: 'enemy_turn', log },
        blackFlashActive: result.isBlackFlash,
      };
    }

    case 'ENEMY_TAKE_TURN': {
      if (!state.combat || !state.player) return state;
      if (state.combat.phase !== 'enemy_turn') return state;

      const result = rollEnemyDamage(state.combat.enemy, state.player.stats, state.combat.turn);
      const newHp = Math.max(0, state.player.stats.hp - result.damage);
      const newCE = Math.min(
        state.player.stats.maxCursedEnergy,
        state.player.stats.cursedEnergy + 10,
      );
      const log = [...state.combat.log, {
        turn: state.combat.turn,
        actor: 'enemy' as const,
        text: result.damage === 0 ? result.narrative : `${result.narrative} (-${result.damage} HP)`,
        isDamage: result.damage > 0,
        isBlackFlash: false,
      }];

      const updatedPlayer = {
        ...state.player,
        stats: { ...state.player.stats, hp: newHp, cursedEnergy: newCE },
      };

      if (newHp <= 0) {
        return {
          ...state,
          player: updatedPlayer,
          combat: { ...state.combat, phase: 'defeat', log, turn: state.combat.turn + 1 },
        };
      }

      return {
        ...state,
        player: updatedPlayer,
        combat: {
          ...state.combat,
          phase: 'player_turn',
          log,
          turn: state.combat.turn + 1,
        },
      };
    }

    case 'END_COMBAT': {
      if (!state.combat || !state.player) return state;
      if (action.payload === 'victory') {
        const expGain = state.combat.enemy.experienceReward;
        const newProg = checkLevelUp({
          ...state.player.progression,
          experience: state.player.progression.experience + expGain,
        });
        const gradeUpdates = gradeFlags(newProg.grade);
        const updatedPlayer: PlayerCharacter = {
          ...state.player,
          progression: newProg,
          flags: { ...state.player.flags, ...gradeUpdates },
        };
        const afterSceneId = state.pendingCombatEnemyId ? null : state.currentSceneId;
        return {
          ...state,
          player: updatedPlayer,
          combat: null,
          pendingCombatEnemyId: null,
          screen: afterSceneId ? 'dialogue' : 'world_map',
        };
      }
      if (action.payload === 'fled') {
        return { ...state, combat: null, screen: 'world_map', pendingCombatEnemyId: null };
      }
      // defeat — restore 30% HP
      const restoredHp = Math.floor(state.player.stats.maxHp * 0.3);
      return {
        ...state,
        player: {
          ...state.player,
          stats: { ...state.player.stats, hp: restoredHp, cursedEnergy: 50 },
        },
        combat: null,
        screen: 'world_map',
        pendingCombatEnemyId: null,
      };
    }

    // ─── Relationships ───────────────────────────────────────────────────────
    case 'UPDATE_RELATIONSHIP_SCORE': {
      const { npcId, delta } = action.payload;
      const existing = state.relationships[npcId] ?? defaultRelationship(npcId);
      const newScore = Math.max(0, Math.min(100, existing.score + delta));
      const newTier = scoreTier(newScore, existing.isRival, existing.isEnemy, existing.isRomanceActive, existing.tier === 'partner');
      return {
        ...state,
        relationships: {
          ...state.relationships,
          [npcId]: { ...existing, score: newScore, tier: newTier },
        },
      };
    }

    case 'SET_RIVAL': {
      const existing = state.relationships[action.payload] ?? defaultRelationship(action.payload);
      return {
        ...state,
        relationships: {
          ...state.relationships,
          [action.payload]: { ...existing, isRival: true, tier: 'rival' },
        },
      };
    }

    case 'TRIGGER_ROMANCE': {
      const existing = state.relationships[action.payload] ?? defaultRelationship(action.payload);
      if (existing.score < 60) return state;
      return {
        ...state,
        relationships: {
          ...state.relationships,
          [action.payload]: { ...existing, isRomanceActive: true, tier: 'crush' },
        },
      };
    }

    case 'COMPLETE_CONFESSION': {
      const existing = state.relationships[action.payload];
      if (!existing || existing.score < 85) return state;
      return {
        ...state,
        relationships: {
          ...state.relationships,
          [action.payload]: { ...existing, tier: 'partner' },
        },
      };
    }

    // ─── Progression ─────────────────────────────────────────────────────────
    case 'AWARD_EXPERIENCE': {
      if (!state.player) return state;
      const newProg = checkLevelUp({
        ...state.player.progression,
        experience: state.player.progression.experience + action.payload,
      });
      const statBoosts = statGrowthOnLevelUp(state.player.stats);
      const gradeUpdates = gradeFlags(newProg.grade);
      return {
        ...state,
        player: {
          ...state.player,
          progression: newProg,
          stats: newProg.level > state.player.progression.level
            ? { ...state.player.stats, ...statBoosts }
            : state.player.stats,
          flags: { ...state.player.flags, ...gradeUpdates },
        },
      };
    }

    case 'UNLOCK_TECHNIQUE': {
      if (!state.player) return state;
      if (state.player.techniqueIds.includes(action.payload)) return state;
      return {
        ...state,
        player: {
          ...state.player,
          techniqueIds: [...state.player.techniqueIds, action.payload],
        },
      };
    }

    // ─── Animals ─────────────────────────────────────────────────────────────
    case 'ADOPT_ANIMAL': {
      if (!state.player) return state;
      const template = animalTemplates.find(t => t.species === action.payload.species);
      if (!template) return state;
      const newAnimal = {
        id: `animal_${Date.now()}`,
        species: action.payload.species,
        name: action.payload.name || template.defaultName,
        bondLevel: 1,
        ability: template.ability,
        abilityCooldown: template.abilityCooldown,
        description: template.description,
        adoptionSceneId: template.adoptionSceneId,
        flavorText: template.flavorText,
        baseAbilityPower: template.baseAbilityPower,
        emoji: template.emoji,
      };
      return {
        ...state,
        animals: [...state.animals, newAnimal],
        player: {
          ...state.player,
          animalCompanionIds: [...state.player.animalCompanionIds, newAnimal.id],
          activeAnimalId: state.player.activeAnimalId ?? newAnimal.id,
        },
      };
    }

    case 'NAME_ANIMAL': {
      return {
        ...state,
        animals: state.animals.map(a =>
          a.id === action.payload.animalId ? { ...a, name: action.payload.name } : a,
        ),
      };
    }

    // ─── Inventory ────────────────────────────────────────────────────────────
    case 'EQUIP_WEAPON': {
      if (!state.player) return state;
      return {
        ...state,
        player: { ...state.player, weaponId: action.payload },
        inventory: { ...state.inventory, equippedWeaponId: action.payload },
      };
    }

    case 'ADD_ITEM': {
      const existing = state.inventory.items.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          inventory: {
            ...state.inventory,
            items: state.inventory.items.map(i =>
              i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i,
            ),
          },
        };
      }
      return {
        ...state,
        inventory: { ...state.inventory, items: [...state.inventory.items, action.payload] },
      };
    }

    case 'USE_ITEM': {
      if (!state.player) return state;
      const item = state.inventory.items.find(i => i.id === action.payload);
      if (!item || !item.effect) return state;
      const stat = item.effect.stat as keyof typeof state.player.stats;
      const newVal = Math.min(
        (state.player.stats as any)[`max${stat.charAt(0).toUpperCase() + stat.slice(1)}`] ?? 9999,
        (state.player.stats as any)[stat] + item.effect.amount,
      );
      const newItems = item.quantity <= 1
        ? state.inventory.items.filter(i => i.id !== action.payload)
        : state.inventory.items.map(i => i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i);
      return {
        ...state,
        player: { ...state.player, stats: { ...state.player.stats, [stat]: newVal } },
        inventory: { ...state.inventory, items: newItems },
      };
    }

    // ─── Save / Load ─────────────────────────────────────────────────────────
    case 'SAVE_GAME': {
      saveGame(state, action.payload);
      return state;
    }

    case 'LOAD_GAME': {
      const loaded = loadGame(action.payload);
      if (!loaded) return state;
      return { ...initialState, ...loaded, saveSlots: state.saveSlots };
    }

    case 'DELETE_SAVE': {
      deleteSave(action.payload);
      return state;
    }

    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };

    default:
      return state;
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function initiateCombat(state: GameState, enemyId: string, afterSceneId: string | null): GameState {
  const enemy = enemyById(enemyId);
  if (!enemy || !state.player) return state;
  const combat: CombatState = {
    phase: 'player_turn',
    enemy,
    playerHpSnapshot: state.player.stats.hp,
    enemyHp: enemy.stats.maxHp,
    enemyMaxHp: enemy.stats.maxHp,
    turn: 1,
    log: [{
      turn: 0, actor: 'system',
      text: enemy.narrativeIntro,
      isDamage: false, isBlackFlash: false,
    }],
    animalAssisting: state.player.activeAnimalId !== null,
    animalCooldown: 0,
    techniqueCooldowns: {},
    isBlackFlashActive: false,
    playerStatusEffects: [],
  };
  return {
    ...state,
    combat,
    screen: 'combat',
    pendingCombatEnemyId: afterSceneId,
    currentSceneId: afterSceneId,
  };
}

function applyEffects(state: GameState, effects: import('../types').ChoiceEffect[]): GameState {
  let s = state;
  for (const effect of effects) {
    switch (effect.type) {
      case 'set_flag':
        if (!s.player) break;
        s = { ...s, player: { ...s.player, flags: { ...s.player.flags, [effect.target]: effect.value } } };
        break;
      case 'add_relationship': {
        const existing = s.relationships[effect.target] ?? defaultRelationship(effect.target);
        const newScore = Math.max(0, Math.min(100, existing.score + Number(effect.value)));
        const newTier = scoreTier(newScore, existing.isRival, existing.isEnemy, existing.isRomanceActive, existing.tier === 'partner');
        s = { ...s, relationships: { ...s.relationships, [effect.target]: { ...existing, score: newScore, tier: newTier } } };
        break;
      }
      case 'remove_relationship': {
        const existing = s.relationships[effect.target] ?? defaultRelationship(effect.target);
        const newScore = Math.max(0, existing.score - Number(effect.value));
        const newTier = scoreTier(newScore, existing.isRival, existing.isEnemy, existing.isRomanceActive, existing.tier === 'partner');
        s = { ...s, relationships: { ...s.relationships, [effect.target]: { ...existing, score: newScore, tier: newTier } } };
        break;
      }
      case 'change_location':
        s = { ...s, currentLocationId: String(effect.value) };
        break;
      case 'start_scene':
        s = { ...s, currentSceneId: String(effect.value), dialogueLineIndex: 0 };
        break;
      default:
        break;
    }
  }
  return s;
}

function applyAffinityChanges(state: GameState, changes: Record<string, number>): GameState {
  let s = state;
  for (const [npcId, delta] of Object.entries(changes)) {
    const existing = s.relationships[npcId] ?? defaultRelationship(npcId);
    const newScore = Math.max(0, Math.min(100, existing.score + delta));
    const newTier = scoreTier(newScore, existing.isRival, existing.isEnemy, existing.isRomanceActive, existing.tier === 'partner');
    s = { ...s, relationships: { ...s.relationships, [npcId]: { ...existing, score: newScore, tier: newTier } } };
  }
  return s;
}

function handleAnimalAbility(state: GameState): GameState {
  if (!state.combat || !state.player || !state.player.activeAnimalId) return state;
  if (state.combat.animalCooldown > 0) {
    const log = [...state.combat.log, { turn: state.combat.turn, actor: 'system' as const, text: 'Your companion\'s ability is still recharging!', isDamage: false, isBlackFlash: false }];
    return { ...state, combat: { ...state.combat, log } };
  }
  const animal = state.animals.find(a => a.id === state.player!.activeAnimalId);
  if (!animal) return state;
  const result = animalAbilityResult(animal.ability, animal.baseAbilityPower, state.combat.enemy.name);
  let newEnemyHp = state.combat.enemyHp - result.damage;
  let newPlayerHp = Math.min(state.player.stats.maxHp, state.player.stats.hp + result.healAmount);
  const log = [...state.combat.log, { turn: state.combat.turn, actor: 'animal' as const, text: result.narrative, isDamage: result.damage > 0, isBlackFlash: false }];
  return {
    ...state,
    player: { ...state.player, stats: { ...state.player.stats, hp: newPlayerHp } },
    combat: {
      ...state.combat,
      enemyHp: Math.max(0, newEnemyHp),
      animalCooldown: animal.abilityCooldown,
      log,
      phase: newEnemyHp <= 0 ? 'victory' : 'enemy_turn',
    },
  };
}

function handleItemUse(state: GameState, itemId: string): GameState {
  const item = state.inventory.items.find(i => i.id === itemId);
  if (!item || !item.effect || !state.player) return state;
  const stat = item.effect.stat as keyof typeof state.player.stats;
  const newVal = Math.min(
    (state.player.stats as any)[`max${stat.charAt(0).toUpperCase() + stat.slice(1)}`] ?? 9999,
    (state.player.stats as any)[stat] + item.effect.amount,
  );
  const newItems = item.quantity <= 1
    ? state.inventory.items.filter(i => i.id !== itemId)
    : state.inventory.items.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
  const log = [...(state.combat?.log ?? []), { turn: state.combat?.turn ?? 0, actor: 'player' as const, text: `You used ${item.name}! +${item.effect.amount} ${stat}.`, isDamage: false, isBlackFlash: false }];
  return {
    ...state,
    player: { ...state.player, stats: { ...state.player.stats, [stat]: newVal } },
    inventory: { ...state.inventory, items: newItems },
    combat: state.combat ? { ...state.combat, log, phase: 'enemy_turn' } : null,
  };
}
