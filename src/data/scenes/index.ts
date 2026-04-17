import type { SceneRegistry } from '../../types';
import { prologueScenes } from './prologue';
import { tokyoHighScenes } from './tokyoHigh';
import { kyotoScenes } from './kyoto';
import { shibuyaScenes } from './shibuya';
import { animalScenes } from './animals';

export const sceneRegistry: SceneRegistry = {
  ...prologueScenes,
  ...tokyoHighScenes,
  ...kyotoScenes,
  ...shibuyaScenes,
  ...animalScenes,
};

export const sceneById = (id: string) => sceneRegistry[id];
