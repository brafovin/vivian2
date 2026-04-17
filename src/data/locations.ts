export interface Location {
  id: string;
  name: string;
  description: string;
  emoji: string;
  backgroundKey: string;
  availableNPCIds: string[];
  availableEnemyIds: string[];
  unlockCondition?: string;
  startingSceneId: string;
}

export const locations: Location[] = [
  {
    id: 'tokyo_jujutsu_high',
    name: 'Tokyo Jujutsu High',
    description: 'The prestigious school for jujutsu sorcerers. Home to Gojo, Yuji, Megumi, and Nobara.',
    emoji: '🏫',
    backgroundKey: 'bg_tokyo_school',
    availableNPCIds: ['yuji', 'megumi', 'nobara', 'gojo', 'nanami', 'panda', 'inumaki', 'maki'],
    availableEnemyIds: ['finger_bearer', 'cursed_womb_grade2', 'transfigured_human'],
    startingSceneId: 'tokyo_arrival_001',
  },
  {
    id: 'shibuya',
    name: 'Shibuya',
    description: 'The bustling city district where cursed spirits have awakened en masse.',
    emoji: '🌆',
    backgroundKey: 'bg_shibuya',
    availableNPCIds: ['yuji', 'nanami', 'todo', 'mahito'],
    availableEnemyIds: ['transfigured_human', 'mahito_clone', 'grade1_curse'],
    unlockCondition: 'met_gojo',
    startingSceneId: 'shibuya_arrival_001',
  },
  {
    id: 'kyoto_jujutsu_high',
    name: 'Kyoto Jujutsu High',
    description: 'The rival school. Home to Todo, Maki, and other Kyoto sorcerers.',
    emoji: '⛩️',
    backgroundKey: 'bg_kyoto_school',
    availableNPCIds: ['todo', 'maki', 'yuta'],
    availableEnemyIds: ['cursed_womb_grade2', 'grade1_curse'],
    unlockCondition: 'met_yuji',
    startingSceneId: 'kyoto_arrival_001',
  },
  {
    id: 'jujutsu_prison',
    name: 'Jujutsu Prison',
    description: 'Where dangerous sorcerers and cursed objects are contained.',
    emoji: '⛓️',
    backgroundKey: 'bg_prison',
    availableNPCIds: ['sukuna', 'geto'],
    availableEnemyIds: ['special_grade_curse', 'grade1_curse'],
    unlockCondition: 'grade_2',
    startingSceneId: 'prison_arrival_001',
  },
  {
    id: 'cursed_womb',
    name: 'Cursed Womb Location',
    description: 'A place warped by a cursed spirit\'s domain. Extremely dangerous.',
    emoji: '💀',
    backgroundKey: 'bg_cursed_womb',
    availableNPCIds: [],
    availableEnemyIds: ['finger_bearer', 'special_grade_curse', 'transfigured_human'],
    unlockCondition: 'met_megumi',
    startingSceneId: 'cursed_womb_arrival_001',
  },
  {
    id: 'hidden_inventory',
    name: 'Hidden Inventory Site',
    description: 'An old clan stronghold. Secrets of the past lie here.',
    emoji: '🏯',
    backgroundKey: 'bg_stronghold',
    availableNPCIds: ['nanami', 'gojo'],
    availableEnemyIds: ['curse_user_assassin', 'grade1_curse'],
    unlockCondition: 'grade_3',
    startingSceneId: 'hidden_inventory_arrival_001',
  },
  {
    id: 'forest_outskirts',
    name: 'Forest Outskirts',
    description: 'A peaceful forest where animal companions can be found.',
    emoji: '🌲',
    backgroundKey: 'bg_forest',
    availableNPCIds: [],
    availableEnemyIds: ['weak_curse', 'forest_spirit'],
    startingSceneId: 'forest_arrival_001',
  },
];

export const locationById = (id: string) => locations.find(l => l.id === id);
