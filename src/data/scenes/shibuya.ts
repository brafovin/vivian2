import type { SceneRegistry } from '../../types';

export const shibuyaScenes: SceneRegistry = {
  shibuya_arrival_001: {
    id: 'shibuya_arrival_001',
    type: 'narration',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'narrator', text: 'Shibuya. A curtain of cursed energy has descended, trapping thousands of civilians.' },
      { speakerId: 'narrator', text: 'The air is thick with terror. Transfigured humans are running amok in the streets.' },
      { speakerId: 'narrator', text: 'This is the Shibuya Incident — the largest coordinated cursed spirit attack in history.' },
    ],
    choices: [
      { id: 'c1', text: 'Find Nanami and help coordinate', nextSceneId: 'shibuya_nanami_001' },
      { id: 'c2', text: 'Fight your way through the curse-infested streets', nextSceneId: 'shibuya_combat_001' },
      { id: 'c3', text: 'Look for Yuji — he must be here', nextSceneId: 'shibuya_yuji_001' },
    ],
    requiredFlags: { met_gojo: true },
  },

  shibuya_nanami_001: {
    id: 'shibuya_nanami_001',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'nanami', emotion: 'serious', text: 'You\'re here. Good. We need every capable sorcerer.', portraitSide: 'right' },
      { speakerId: 'nanami', emotion: 'neutral', text: 'Thousands of civilians are trapped inside the curtain. Our priority is their survival.', portraitSide: 'right' },
      { speakerId: 'nanami', emotion: 'serious', text: 'I\'ll take point. Stay close and don\'t get reckless.', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Understood. Let\'s go, Nanami-san.',
        nextSceneId: 'shibuya_combat_001',
        effects: [{ type: 'add_relationship', target: 'nanami', value: 10 }],
      },
    ],
  },

  shibuya_combat_001: {
    id: 'shibuya_combat_001',
    type: 'combat_trigger',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'narrator', text: 'A pack of transfigured humans lurches toward you from the shadows!' },
    ],
    combatEnemyId: 'transfigured_human',
    nextSceneId: 'shibuya_after_combat_001',
  },

  shibuya_after_combat_001: {
    id: 'shibuya_after_combat_001',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'narrator', text: 'The transfigured human is exorcised. More will come.' },
    ],
    nextSceneId: 'shibuya_arrival_001',
  },

  shibuya_yuji_001: {
    id: 'shibuya_yuji_001',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'yuji', emotion: 'serious', text: 'You came! I\'m glad... and worried.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'angry', text: 'Mahito is here. He\'s behind most of this. We have to stop him.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Let\'s take him down together.',
        nextSceneId: 'shibuya_mahito_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 12 }],
      },
    ],
  },

  shibuya_mahito_001: {
    id: 'shibuya_mahito_001',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'mahito', emotion: 'happy', text: 'Oh? Another sorcerer. How fun! I love getting to test new people.', portraitSide: 'right' },
      { speakerId: 'mahito', emotion: 'smiling', text: 'Your soul... it\'s interesting. I wonder what shape it takes on the inside.', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'I\'ll destroy you here and now.',
        nextSceneId: 'shibuya_mahito_combat_001',
        effects: [{ type: 'set_flag', target: 'confronted_mahito', value: true }],
      },
      {
        id: 'c2',
        text: '(Stay calm. Direct engagement could be fatal.)',
        nextSceneId: 'shibuya_arrival_001',
      },
    ],
  },

  shibuya_mahito_combat_001: {
    id: 'shibuya_mahito_combat_001',
    type: 'combat_trigger',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'mahito', emotion: 'happy', text: 'Now we\'re having fun!', portraitSide: 'right' },
    ],
    combatEnemyId: 'mahito_clone',
    nextSceneId: 'shibuya_mahito_aftermath',
  },

  shibuya_mahito_aftermath: {
    id: 'shibuya_mahito_aftermath',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'narrator', text: 'Mahito retreats, his form flickering. You\'ve won this exchange.' },
      { speakerId: 'yuji', emotion: 'serious', text: 'He\'ll be back. But you did it — you actually hurt him!', portraitSide: 'left' },
    ],
    nextSceneId: 'shibuya_arrival_001',
    affinityChanges: { yuji: 8 },
    onEnterEffects: [{ type: 'set_flag', target: 'defeated_mahito_once', value: true }],
  },
};
