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
    name: 'Tokioter Jujutsu-Oberschule',
    description: 'Die renommierte Schule für Jujutsu-Zauberer. Heimat von Gojo, Yuji, Megumi und Nobara.',
    emoji: '🏫',
    backgroundKey: 'bg_tokyo_school',
    availableNPCIds: ['yuji', 'megumi', 'nobara', 'gojo', 'nanami', 'panda', 'inumaki', 'maki'],
    availableEnemyIds: ['finger_bearer', 'cursed_womb_grade2', 'transfigured_human'],
    startingSceneId: 'tokyo_arrival_001',
  },
  {
    id: 'shibuya',
    name: 'Shibuya',
    description: 'Der belebte Stadtbezirk, in dem Fluchgeister in Massen erwacht sind.',
    emoji: '🌆',
    backgroundKey: 'bg_shibuya',
    availableNPCIds: ['yuji', 'nanami', 'todo', 'mahito'],
    availableEnemyIds: ['transfigured_human', 'mahito_clone', 'grade1_curse'],
    unlockCondition: 'met_gojo',
    startingSceneId: 'shibuya_arrival_001',
  },
  {
    id: 'kyoto_jujutsu_high',
    name: 'Kyotoer Jujutsu-Oberschule',
    description: 'Die Rivalenschule. Heimat von Todo, Maki und anderen Kyoto-Zauberern.',
    emoji: '⛩️',
    backgroundKey: 'bg_kyoto_school',
    availableNPCIds: ['todo', 'maki', 'yuta'],
    availableEnemyIds: ['cursed_womb_grade2', 'grade1_curse'],
    unlockCondition: 'met_yuji',
    startingSceneId: 'kyoto_arrival_001',
  },
  {
    id: 'jujutsu_prison',
    name: 'Jujutsu-Gefängnis',
    description: 'Wo gefährliche Zauberer und verfluchte Objekte verwahrt werden.',
    emoji: '⛓️',
    backgroundKey: 'bg_prison',
    availableNPCIds: ['sukuna', 'geto'],
    availableEnemyIds: ['special_grade_curse', 'grade1_curse'],
    unlockCondition: 'grade_2',
    startingSceneId: 'prison_arrival_001',
  },
  {
    id: 'cursed_womb',
    name: 'Verfluchter Mutterschoß',
    description: 'Ein Ort, verzerrt durch die Domäne eines Fluchgeistes. Äußerst gefährlich.',
    emoji: '💀',
    backgroundKey: 'bg_cursed_womb',
    availableNPCIds: [],
    availableEnemyIds: ['finger_bearer', 'special_grade_curse', 'transfigured_human'],
    unlockCondition: 'met_megumi',
    startingSceneId: 'cursed_womb_arrival_001',
  },
  {
    id: 'hidden_inventory',
    name: 'Verstecktes Lager',
    description: 'Eine alte Clanbefestigung. Geheimnisse der Vergangenheit liegen hier verborgen.',
    emoji: '🏯',
    backgroundKey: 'bg_stronghold',
    availableNPCIds: ['nanami', 'gojo'],
    availableEnemyIds: ['curse_user_assassin', 'grade1_curse'],
    unlockCondition: 'grade_3',
    startingSceneId: 'hidden_inventory_arrival_001',
  },
  {
    id: 'forest_outskirts',
    name: 'Waldrand',
    description: 'Ein ruhiger Wald, in dem Tierbegleiter gefunden werden können.',
    emoji: '🌲',
    backgroundKey: 'bg_forest',
    availableNPCIds: [],
    availableEnemyIds: ['weak_curse', 'forest_spirit'],
    startingSceneId: 'forest_arrival_001',
  },
];

export const locationById = (id: string) => locations.find(l => l.id === id);
