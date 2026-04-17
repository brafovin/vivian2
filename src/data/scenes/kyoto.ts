import type { SceneRegistry } from '../../types';

export const kyotoScenes: SceneRegistry = {
  kyoto_arrival_001: {
    id: 'kyoto_arrival_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'narrator', text: 'You arrive at Kyoto Jujutsu High. The atmosphere here is more formal, more traditional.' },
    ],
    choices: [
      { id: 'c1', text: 'Find Todo', nextSceneId: 'kyoto_todo_intro_001' },
      { id: 'c2', text: 'Find Maki', nextSceneId: 'kyoto_maki_intro_001' },
      { id: 'c3', text: 'Train in the Kyoto courtyard', nextSceneId: 'kyoto_training_001' },
    ],
  },

  kyoto_todo_intro_001: {
    id: 'kyoto_todo_intro_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'todo', emotion: 'happy', text: 'YOU! I\'ve been waiting for a worthy opponent!', portraitSide: 'left' },
      { speakerId: 'todo', emotion: 'serious', text: 'But first — what\'s your type? In women... or men, whatever. Someone you\'d dedicate your heart to!', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Someone with strength — not just physical, but of spirit.',
        nextSceneId: 'kyoto_todo_bestfriend_001',
        effects: [{ type: 'add_relationship', target: 'todo', value: 20 }],
      },
      {
        id: 'c2',
        text: 'Someone kind, who never gives up.',
        nextSceneId: 'kyoto_todo_bestfriend_001',
        effects: [{ type: 'add_relationship', target: 'todo', value: 15 }],
      },
      {
        id: 'c3',
        text: 'That\'s... a strange question.',
        nextSceneId: 'kyoto_todo_disappoint_001',
        effects: [{ type: 'add_relationship', target: 'todo', value: -5 }],
      },
    ],
  },

  kyoto_todo_bestfriend_001: {
    id: 'kyoto_todo_bestfriend_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'todo', emotion: 'happy', text: 'MAGNIFICENT! That answer! We have the same type!', portraitSide: 'left' },
      { speakerId: 'todo', emotion: 'serious', text: 'You and I — we are BEST FRIENDS from this moment forward!', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'Todo claps you on the shoulder with enough force to rattle your bones.' },
    ],
    nextSceneId: 'kyoto_arrival_001',
    affinityChanges: { todo: 10 },
    onEnterEffects: [{ type: 'set_flag', target: 'todo_bestfriend', value: true }],
  },

  kyoto_todo_disappoint_001: {
    id: 'kyoto_todo_disappoint_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'todo', emotion: 'angry', text: 'A strange question?! You have no passion! Absolutely pathetic!', portraitSide: 'left' },
      { speakerId: 'todo', emotion: 'serious', text: 'We\'ll talk again when you figure out what you want from life.', portraitSide: 'left' },
    ],
    nextSceneId: 'kyoto_arrival_001',
  },

  kyoto_maki_intro_001: {
    id: 'kyoto_maki_intro_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'maki', emotion: 'neutral', text: 'You made it to Kyoto. What do you want?', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'I want to train with you. Your weapon skills are something else.',
        nextSceneId: 'kyoto_maki_training_001',
        effects: [{ type: 'add_relationship', target: 'maki', value: 10 }],
      },
      {
        id: 'c2',
        text: 'How did you get so strong without cursed energy?',
        nextSceneId: 'kyoto_maki_backstory_001',
        effects: [{ type: 'add_relationship', target: 'maki', value: 8 }],
        requiresRelationship: { npcId: 'maki', minScore: 15 },
      },
    ],
  },

  kyoto_maki_training_001: {
    id: 'kyoto_maki_training_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'maki', emotion: 'serious', text: 'Training? Fine. But don\'t hold back just because I don\'t have cursed energy.', portraitSide: 'right' },
      { speakerId: 'narrator', text: 'You spar with Maki. Her speed and precision are extraordinary — she reads every one of your moves.' },
      { speakerId: 'maki', emotion: 'neutral', text: 'Not bad. You\'re worth training with.', portraitSide: 'right' },
    ],
    nextSceneId: 'kyoto_arrival_001',
    affinityChanges: { maki: 5 },
  },

  kyoto_maki_backstory_001: {
    id: 'kyoto_maki_backstory_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'maki', emotion: 'serious', text: 'The Zenin clan treated me like garbage for being born without cursed energy.', portraitSide: 'right' },
      { speakerId: 'maki', emotion: 'angry', text: 'So I trained harder than anyone. I\'ll prove that cursed energy is just a crutch.', portraitSide: 'right' },
      { speakerId: 'maki', emotion: 'neutral', text: 'What makes you strong is what\'s inside you. Remember that.', portraitSide: 'right' },
    ],
    nextSceneId: 'kyoto_arrival_001',
    affinityChanges: { maki: 8 },
  },

  kyoto_training_001: {
    id: 'kyoto_training_001',
    type: 'narration',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'narrator', text: 'You train in the Kyoto courtyard. The different environment challenges your body in new ways.' },
    ],
    nextSceneId: 'kyoto_arrival_001',
  },
};
