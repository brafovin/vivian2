import type { GameState } from '../types';
import { sceneById } from '../data/scenes';
import { getAvailableChoices, getCurrentLine, isSceneComplete, shouldShowChoices } from '../utils/sceneEngine';

export const selectCurrentScene = (state: GameState) =>
  state.currentSceneId ? sceneById(state.currentSceneId) : null;

export const selectCurrentLine = (state: GameState) => getCurrentLine(state);

export const selectIsSceneComplete = (state: GameState) => isSceneComplete(state);

export const selectShouldShowChoices = (state: GameState) => shouldShowChoices(state);

export const selectAvailableChoices = (state: GameState) => {
  const scene = selectCurrentScene(state);
  if (!scene) return [];
  return getAvailableChoices(scene, state);
};

export const selectRelationship = (state: GameState, npcId: string) =>
  state.relationships[npcId];

export const selectActiveAnimal = (state: GameState) => {
  if (!state.player?.activeAnimalId) return null;
  return state.animals.find(a => a.id === state.player!.activeAnimalId) ?? null;
};

export const selectHpPercent = (state: GameState) => {
  if (!state.player) return 0;
  return state.player.stats.hp / state.player.stats.maxHp;
};

export const selectCEPercent = (state: GameState) => {
  if (!state.player) return 0;
  return state.player.stats.cursedEnergy / state.player.stats.maxCursedEnergy;
};

export const selectExpPercent = (state: GameState) => {
  if (!state.player) return 0;
  return state.player.progression.experience / state.player.progression.experienceToNext;
};

export const selectIsBlackFlashAvailable = (state: GameState) => {
  if (!state.player) return false;
  return state.player.stats.cursedEnergy >= state.player.stats.maxCursedEnergy * 0.3;
};

export const selectCanAnimalAct = (state: GameState) => {
  if (!state.combat || !state.player?.activeAnimalId) return false;
  return state.combat.animalCooldown === 0;
};
