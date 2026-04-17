import type { SceneRegistry } from '../../types';

export const tokyoHighScenes: SceneRegistry = {
  tokyo_arrival_001: {
    id: 'tokyo_arrival_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'You return to Tokyo Jujutsu High. The familiar building feels like a home now.' },
      { speakerId: 'narrator', text: 'Who do you want to spend time with today?' },
    ],
    choices: [
      { id: 'c1', text: 'Find Yuji', nextSceneId: 'tokyo_yuji_intro_001' },
      { id: 'c2', text: 'Find Megumi', nextSceneId: 'tokyo_megumi_intro_001' },
      { id: 'c3', text: 'Find Nobara', nextSceneId: 'tokyo_nobara_intro_001' },
      { id: 'c4', text: 'Train alone', nextSceneId: 'tokyo_solo_training_001' },
    ],
  },

  tokyo_yuji_intro_001: {
    id: 'tokyo_yuji_intro_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'yuji', emotion: 'happy', text: 'Oh hey! Perfect timing — I was just about to train!', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'happy', text: 'Wanna spar? I promise I won\'t go full Divergent Fist on you... probably.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Let\'s do it! I\'ve been wanting to test myself.',
        nextSceneId: 'tokyo_yuji_spar_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 8 }],
      },
      {
        id: 'c2',
        text: 'I\'d rather watch you train today.',
        nextSceneId: 'tokyo_yuji_watch_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 5 }],
      },
      {
        id: 'c3',
        text: 'Can we talk instead? I want to know more about you.',
        nextSceneId: 'tokyo_yuji_talk_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 6 }],
        requiresRelationship: { npcId: 'yuji', minScore: 10 },
      },
    ],
    affinityChanges: {},
  },

  tokyo_yuji_spar_001: {
    id: 'tokyo_yuji_spar_001',
    type: 'combat_trigger',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'yuji', emotion: 'serious', text: 'Alright, let\'s go! Give me everything you\'ve got!', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'You and Yuji square off in the courtyard. A friendly sparring match begins!' },
    ],
    nextSceneId: 'tokyo_yuji_after_spar',
    combatEnemyId: 'yuji_spar',
  },

  tokyo_yuji_after_spar: {
    id: 'tokyo_yuji_after_spar',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'yuji', emotion: 'happy', text: 'That was incredible! You\'re really something else!', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'happy', text: 'I feel like we really connected through fighting. That\'s the best way to understand someone!', portraitSide: 'left' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { yuji: 5 },
  },

  tokyo_yuji_watch_001: {
    id: 'tokyo_yuji_watch_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'yuji', emotion: 'happy', text: 'Sure! Maybe you can give me some pointers!', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'You watch Yuji train. His raw power is astounding — each strike carries immense cursed energy.' },
      { speakerId: 'yuji', emotion: 'serious', text: 'What do you think? I\'m still working on my Black Flash timing...', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Your physical power is amazing. You just need more technique.',
        nextSceneId: 'tokyo_arrival_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 6 }],
      },
      {
        id: 'c2',
        text: 'You\'re already incredible. Don\'t overthink it.',
        nextSceneId: 'tokyo_arrival_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 8 }],
      },
    ],
  },

  tokyo_yuji_talk_001: {
    id: 'tokyo_yuji_talk_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'yuji', emotion: 'happy', text: 'Oh! Yeah, sure! I like talking.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'neutral', text: 'I want to give people a proper death. That\'s my vow as a sorcerer.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'serious', text: 'My grandfather told me before he died — surround yourself with people, and die with them by your side.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'That\'s a beautiful way to see it. I respect that.',
        nextSceneId: 'tokyo_arrival_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 12 }],
      },
      {
        id: 'c2',
        text: 'I want to fight alongside you. Always.',
        nextSceneId: 'tokyo_yuji_bond_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 10 }],
        requiresRelationship: { npcId: 'yuji', minScore: 25 },
      },
    ],
  },

  tokyo_yuji_bond_001: {
    id: 'tokyo_yuji_bond_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'yuji', emotion: 'happy', text: 'Yeah... me too.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'serious', text: 'No matter what happens in this world of curses — I\'m glad you\'re here.', portraitSide: 'left' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { yuji: 5 },
  },

  tokyo_megumi_intro_001: {
    id: 'tokyo_megumi_intro_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'megumi', emotion: 'neutral', text: 'You again. What do you want?', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Can you teach me about the Ten Shadows Technique?',
        nextSceneId: 'tokyo_megumi_technique_001',
        effects: [{ type: 'add_relationship', target: 'megumi', value: 5 }],
      },
      {
        id: 'c2',
        text: 'I just wanted to check on you.',
        nextSceneId: 'tokyo_megumi_talk_001',
        effects: [{ type: 'add_relationship', target: 'megumi', value: 8 }],
        requiresRelationship: { npcId: 'megumi', minScore: 15 },
      },
      {
        id: 'c3',
        text: 'Nothing in particular. Just wandering.',
        nextSceneId: 'tokyo_arrival_001',
      },
    ],
  },

  tokyo_megumi_technique_001: {
    id: 'tokyo_megumi_technique_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'megumi', emotion: 'neutral', text: 'The Ten Shadows Technique... it allows me to summon shikigami from shadows using my hands as a medium.', portraitSide: 'right' },
      { speakerId: 'megumi', emotion: 'serious', text: 'Each shikigami must be subdued before it can be used. Some I haven\'t mastered yet.', portraitSide: 'right' },
      { speakerId: 'megumi', emotion: 'neutral', text: 'But the ultimate goal is the Chimera Shadow Garden — a domain built on infinite shadow.', portraitSide: 'right' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { megumi: 3 },
  },

  tokyo_megumi_talk_001: {
    id: 'tokyo_megumi_talk_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'megumi', emotion: 'surprised', text: '...Checking on me?', portraitSide: 'right' },
      { speakerId: 'megumi', emotion: 'neutral', text: 'I\'m fine. I always am.', portraitSide: 'right' },
      { speakerId: 'narrator', text: 'There\'s a slight softening in his voice. He seems... touched, even if he won\'t show it.' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { megumi: 5 },
  },

  tokyo_nobara_intro_001: {
    id: 'tokyo_nobara_intro_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'nobara', emotion: 'serious', text: 'Oh, it\'s you. What\'s up?', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Want to train together? I\'d like to see your technique in action.',
        nextSceneId: 'tokyo_nobara_training_001',
        effects: [{ type: 'add_relationship', target: 'nobara', value: 8 }],
      },
      {
        id: 'c2',
        text: 'Let\'s go into the city. I want to see Tokyo.',
        nextSceneId: 'tokyo_nobara_city_001',
        effects: [{ type: 'add_relationship', target: 'nobara', value: 10 }],
        requiresRelationship: { npcId: 'nobara', minScore: 20 },
      },
    ],
  },

  tokyo_nobara_training_001: {
    id: 'tokyo_nobara_training_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'nobara', emotion: 'serious', text: 'Ha! You want to see the Straw Doll Technique? Fine. Watch closely.', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'Nobara drives a nail through a straw doll — the training dummy across the yard shudders and explodes inward.' },
      { speakerId: 'nobara', emotion: 'smiling', text: 'Resonance. The nail connects me to the target through cursed energy. Beautiful, right?', portraitSide: 'left' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { nobara: 5 },
  },

  tokyo_nobara_city_001: {
    id: 'tokyo_nobara_city_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'nobara', emotion: 'happy', text: 'YES! Finally someone who wants to do something fun!', portraitSide: 'left' },
      { speakerId: 'nobara', emotion: 'smiling', text: 'You know, people think being a sorcerer means giving up on living. I don\'t buy that.', portraitSide: 'left' },
      { speakerId: 'nobara', emotion: 'serious', text: 'I fight because I love my life. Every moment of it. That\'s my strength.', portraitSide: 'left' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { nobara: 8 },
  },

  tokyo_solo_training_001: {
    id: 'tokyo_solo_training_001',
    type: 'narration',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'narrator', text: 'You train alone in the courtyard, pushing your body and cursed energy to their limits.' },
      { speakerId: 'narrator', text: 'The sun sets as you finish. Your strength has grown.' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    onEnterEffects: [{ type: 'set_flag', target: 'solo_trained', value: true }],
  },

  tokyo_gojo_intro_001: {
    id: 'tokyo_gojo_intro_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'gojo', emotion: 'smiling', text: 'Still alive, I see. You\'re doing better than most first-years.', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Gojo-sensei, can you teach me something?',
        nextSceneId: 'tokyo_gojo_lesson_001',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 6 }],
      },
      {
        id: 'c2',
        text: 'Sensei, what does it truly mean to be the strongest?',
        nextSceneId: 'tokyo_gojo_philosophy_001',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 8 }],
        requiresRelationship: { npcId: 'gojo', minScore: 20 },
      },
    ],
  },

  tokyo_gojo_lesson_001: {
    id: 'tokyo_gojo_lesson_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'gojo', emotion: 'serious', text: 'Teach you something? Sure. Here\'s the most important lesson:', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Technique alone won\'t save you. Domain Expansion, Black Flash — none of it matters if you can\'t commit 100%.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'serious', text: 'The moment you hesitate is the moment you die. Now, show me what you\'ve learned.', portraitSide: 'right' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { gojo: 3 },
  },

  tokyo_gojo_philosophy_001: {
    id: 'tokyo_gojo_philosophy_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'gojo', emotion: 'neutral', text: 'The strongest...', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'serious', text: 'It means never losing. It means that even if the world turns against you — you stand alone and win.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'But it also means protecting the ones you care about. That\'s the part no one talks about.', portraitSide: 'right' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { gojo: 5 },
  },
};
