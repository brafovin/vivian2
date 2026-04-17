import type { Scene, Choice, GameState } from '../types';
import { sceneRegistry } from '../data/scenes';

export function getScene(id: string): Scene | undefined {
  return sceneRegistry[id];
}

export function evaluateConditions(scene: Scene, state: GameState): boolean {
  if (!scene.requiredFlags) return true;
  const flags = state.player?.flags ?? {};
  return Object.entries(scene.requiredFlags).every(([key, val]) => flags[key] === val);
}

export function getAvailableChoices(scene: Scene, state: GameState): Choice[] {
  if (!scene.choices) return [];
  return scene.choices.filter(choice => {
    if (choice.requiresFlag) {
      const flags = state.player?.flags ?? {};
      if (!flags[choice.requiresFlag]) return false;
    }
    if (choice.requiresRelationship) {
      const rel = state.relationships[choice.requiresRelationship.npcId];
      if (!rel || rel.score < choice.requiresRelationship.minScore) return false;
    }
    return true;
  });
}

export function getCurrentLine(state: GameState) {
  if (!state.currentSceneId) return null;
  const scene = getScene(state.currentSceneId);
  if (!scene) return null;
  return scene.lines[state.dialogueLineIndex] ?? null;
}

export function isSceneComplete(state: GameState): boolean {
  if (!state.currentSceneId) return false;
  const scene = getScene(state.currentSceneId);
  if (!scene) return false;
  return state.dialogueLineIndex >= scene.lines.length;
}

export function shouldShowChoices(state: GameState): boolean {
  if (!state.currentSceneId) return false;
  const scene = getScene(state.currentSceneId);
  if (!scene) return false;
  if (!isSceneComplete(state)) return false;
  const choices = getAvailableChoices(scene, state);
  return choices.length > 0;
}
