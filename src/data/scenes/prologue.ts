import type { SceneRegistry } from '../../types';

export const prologueScenes: SceneRegistry = {
  prologue_001: {
    id: 'prologue_001',
    type: 'narration',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'In this world, negative human emotions — grief, fear, hatred — give rise to Cursed Spirits.' },
      { speakerId: 'narrator', text: 'These spirits prey on humanity from the shadows.' },
      { speakerId: 'narrator', text: 'Jujutsu sorcerers — those who can perceive and combat cursed energy — are humanity\'s only defense.' },
      { speakerId: 'narrator', text: 'Today, a new sorcerer arrives at Tokyo Jujutsu High...' },
      { speakerId: 'narrator', text: 'That sorcerer... is you.' },
    ],
    nextSceneId: 'prologue_002',
  },

  prologue_002: {
    id: 'prologue_002',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'The gates of Tokyo Jujutsu High stand before you. The air itself feels different here — heavy with cursed energy.' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Oh? You must be the new student. I\'m Gojo Satoru. You\'ve probably heard of me.', portraitSide: 'right' },
      { speakerId: 'player', text: '(The man in front of you radiates an absurd amount of cursed energy — even through the blindfold.)' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'I\'ve heard you\'re the strongest.',
        nextSceneId: 'prologue_003a',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 8 }],
      },
      {
        id: 'c2',
        text: 'I\'m just here to train.',
        nextSceneId: 'prologue_003b',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 5 }],
      },
      {
        id: 'c3',
        text: 'I plan to surpass you someday.',
        nextSceneId: 'prologue_003c',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 10 }],
      },
    ],
  },

  prologue_003a: {
    id: 'prologue_003a',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'gojo', emotion: 'happy', text: 'That\'s right! The one and only! I like that you know your facts.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'You\'ll meet the others soon enough. Try not to get killed in your first week!', portraitSide: 'right' },
    ],
    nextSceneId: 'prologue_004',
    affinityChanges: { gojo: 2 },
    onEnterEffects: [{ type: 'set_flag', target: 'met_gojo', value: true }],
  },

  prologue_003b: {
    id: 'prologue_003b',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'gojo', emotion: 'neutral', text: 'Just training, huh? That\'s a good mindset. Most who come here seeking glory end up dead.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Meet the others in the courtyard. Your journey starts now.', portraitSide: 'right' },
    ],
    nextSceneId: 'prologue_004',
    onEnterEffects: [{ type: 'set_flag', target: 'met_gojo', value: true }],
  },

  prologue_003c: {
    id: 'prologue_003c',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'gojo', emotion: 'surprised', text: 'Oh? Now THAT\'s something I don\'t hear often.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'I\'ll be looking forward to it. Get strong. The world needs it.', portraitSide: 'right' },
    ],
    nextSceneId: 'prologue_004',
    affinityChanges: { gojo: 5 },
    onEnterEffects: [{ type: 'set_flag', target: 'met_gojo', value: true }],
  },

  prologue_004: {
    id: 'prologue_004',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'narrator', text: 'In the courtyard, you find three students already gathered.' },
      { speakerId: 'yuji', emotion: 'happy', text: 'Hey! You must be the new student! I\'m Yuji Itadori. Nice to meet you!', portraitSide: 'left' },
      { speakerId: 'megumi', emotion: 'neutral', text: 'Fushiguro Megumi. Don\'t get in my way and we\'ll be fine.', portraitSide: 'right' },
      { speakerId: 'nobara', emotion: 'serious', text: 'Kugisaki Nobara. I\'m going to be the best here, just so you know.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Good to meet you all. Let\'s get strong together.',
        nextSceneId: 'prologue_005',
        effects: [
          { type: 'add_relationship', target: 'yuji', value: 10 },
          { type: 'add_relationship', target: 'megumi', value: 5 },
          { type: 'add_relationship', target: 'nobara', value: 8 },
        ],
      },
      {
        id: 'c2',
        text: 'I\'m here to be the strongest. Stay out of my way.',
        nextSceneId: 'prologue_005',
        effects: [
          { type: 'add_relationship', target: 'yuji', value: 2 },
          { type: 'add_relationship', target: 'megumi', value: 3 },
          { type: 'add_relationship', target: 'nobara', value: -3 },
        ],
      },
      {
        id: 'c3',
        text: 'I look forward to training alongside you.',
        nextSceneId: 'prologue_005',
        effects: [
          { type: 'add_relationship', target: 'yuji', value: 8 },
          { type: 'add_relationship', target: 'megumi', value: 8 },
          { type: 'add_relationship', target: 'nobara', value: 6 },
        ],
      },
    ],
    onEnterEffects: [
      { type: 'set_flag', target: 'met_yuji', value: true },
      { type: 'set_flag', target: 'met_megumi', value: true },
      { type: 'set_flag', target: 'met_nobara', value: true },
    ],
  },

  prologue_005: {
    id: 'prologue_005',
    type: 'narration',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'Your life as a jujutsu sorcerer begins.' },
      { speakerId: 'narrator', text: 'Friendships to forge. Enemies to defeat. Power to claim.' },
      { speakerId: 'narrator', text: 'The world of curses awaits you.' },
    ],
    nextSceneId: 'world_map_open',
    onEnterEffects: [{ type: 'set_flag', target: 'prologue_complete', value: true }],
  },
};
