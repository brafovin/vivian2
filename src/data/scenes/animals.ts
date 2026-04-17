import type { SceneRegistry } from '../../types';

export const animalScenes: SceneRegistry = {
  forest_arrival_001: {
    id: 'forest_arrival_001',
    type: 'narration',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'The forest outskirts of Tokyo. Cursed energy flows here, but also a strange sense of calm.' },
      { speakerId: 'narrator', text: 'Among the trees, you sense the presence of unusual creatures.' },
    ],
    choices: [
      { id: 'c1', text: 'Look for an animal companion', nextSceneId: 'forest_choose_animal' },
      { id: 'c2', text: 'Train in the forest', nextSceneId: 'forest_training_001' },
      { id: 'c3', text: 'Explore for cursed spirits', nextSceneId: 'forest_combat_001' },
    ],
  },

  forest_choose_animal: {
    id: 'forest_choose_animal',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'As you walk through the forest, several animals watch you with unusual intelligence...' },
    ],
    choices: [
      { id: 'c1', text: 'Approach the black cat', nextSceneId: 'animal_black_cat_adopt' },
      { id: 'c2', text: 'Approach the large wolf', nextSceneId: 'animal_wolf_adopt' },
      { id: 'c3', text: 'Look for the eagle above', nextSceneId: 'animal_eagle_adopt' },
      { id: 'c4', text: 'Follow the fox trail', nextSceneId: 'animal_fox_adopt' },
    ],
  },

  animal_black_cat_adopt: {
    id: 'animal_black_cat_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'A sleek black cat steps out from behind a tree. Its eyes glow faintly — cursed energy resonates within it.' },
      { speakerId: 'narrator', text: 'It tilts its head and stares at you, as if evaluating your worth.' },
      { speakerId: 'narrator', text: 'Slowly, it walks to your feet and sits.' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'I\'ll take care of you. What should I call you?',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'black_cat' }],
      },
      {
        id: 'c2',
        text: 'Leave it for now.',
        nextSceneId: 'forest_arrival_001',
      },
    ],
  },

  animal_wolf_adopt: {
    id: 'animal_wolf_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'A large silver-grey wolf watches from between the trees. It\'s enormous — larger than any normal wolf.' },
      { speakerId: 'narrator', text: 'Its fur ripples with faint dark energy. Yet its eyes hold no malice — just a piercing assessment.' },
      { speakerId: 'narrator', text: 'The wolf approaches. It lowers its head in a gesture of... respect?' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'I accept your companionship.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'wolf' }],
      },
      {
        id: 'c2',
        text: 'Leave it for now.',
        nextSceneId: 'forest_arrival_001',
      },
    ],
  },

  animal_eagle_adopt: {
    id: 'animal_eagle_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'High above, an eagle with midnight-black wings circles. It descends with terrifying speed and lands on a branch nearby.' },
      { speakerId: 'narrator', text: 'Its eyes are golden, sharp as blades. When it looks at you, you feel it sees through everything.' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Extend your arm. Let it come to you.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'eagle' }],
      },
      {
        id: 'c2',
        text: 'Leave it for now.',
        nextSceneId: 'forest_arrival_001',
      },
    ],
  },

  animal_fox_adopt: {
    id: 'animal_fox_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'You follow faint paw prints through the undergrowth until you find a fox with nine faint tails sitting in a clearing.' },
      { speakerId: 'narrator', text: 'It\'s tiny, delicate — but the cursed energy it radiates is ancient and strange.' },
      { speakerId: 'narrator', text: 'It speaks — not in words, but you understand: "I have been waiting for someone like you."' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'I accept. Walk with me.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'fox' }],
      },
      {
        id: 'c2',
        text: 'Leave it for now.',
        nextSceneId: 'forest_arrival_001',
      },
    ],
  },

  animal_tiger_adopt: {
    id: 'animal_tiger_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'A white tiger materializes from the morning mist. Its pelt gleams with an inner light.' },
      { speakerId: 'narrator', text: 'Where it walks, the dark cursed energy in the air seems to dissolve.' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Kneel before it in respect.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'white_tiger' }],
      },
      {
        id: 'c2',
        text: 'Leave it for now.',
        nextSceneId: 'forest_arrival_001',
      },
    ],
    requiredFlags: { grade_2: true },
  },

  animal_dragon_adopt: {
    id: 'animal_dragon_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'Deep in the forest, you find a cave. Inside, a small dragon made of condensed cursed energy sleeps.' },
      { speakerId: 'narrator', text: 'It opens one eye. It sees your cursed energy and lets out a small puff of dark flame — greeting? warning? Both?' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Show it your cursed energy as a sign of trust.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'cursed_dragon' }],
      },
      {
        id: 'c2',
        text: 'Leave it for now.',
        nextSceneId: 'forest_arrival_001',
      },
    ],
    requiredFlags: { grade_1: true },
  },

  forest_training_001: {
    id: 'forest_training_001',
    type: 'narration',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'You train among the ancient trees. The natural cursed energy here accelerates your growth.' },
    ],
    nextSceneId: 'forest_arrival_001',
  },

  forest_combat_001: {
    id: 'forest_combat_001',
    type: 'combat_trigger',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'A forest cursed spirit emerges from the trees!' },
    ],
    combatEnemyId: 'forest_spirit',
    nextSceneId: 'forest_arrival_001',
  },
};
