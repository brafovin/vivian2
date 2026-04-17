import type { SceneRegistry } from '../../types';

export const tokyoHighScenes: SceneRegistry = {
  tokyo_arrival_001: {
    id: 'tokyo_arrival_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'Du kehrst zur Tokioter Jujutsu-Oberschule zurück. Das vertraute Gebäude fühlt sich nun wie ein Zuhause an.' },
      { speakerId: 'narrator', text: 'Mit wem möchtest du heute Zeit verbringen?' },
    ],
    choices: [
      { id: 'c1', text: 'Yuji suchen', nextSceneId: 'tokyo_yuji_intro_001' },
      { id: 'c2', text: 'Megumi suchen', nextSceneId: 'tokyo_megumi_intro_001' },
      { id: 'c3', text: 'Nobara suchen', nextSceneId: 'tokyo_nobara_intro_001' },
      { id: 'c4', text: 'Alleine trainieren', nextSceneId: 'tokyo_solo_training_001' },
    ],
  },

  tokyo_yuji_intro_001: {
    id: 'tokyo_yuji_intro_001',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_courtyard',
    lines: [
      { speakerId: 'yuji', emotion: 'happy', text: 'Oh, hey! Perfektes Timing — ich wollte gerade trainieren!', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'happy', text: 'Wollen wir kämpfen? Ich verspreche, ich setze die Gespaltene Faust nicht voll ein... wahrscheinlich.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Los geht\'s! Ich wollte mich schon lange testen.',
        nextSceneId: 'tokyo_yuji_spar_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 8 }],
      },
      {
        id: 'c2',
        text: 'Ich würde heute lieber zuschauen, wie du trainierst.',
        nextSceneId: 'tokyo_yuji_watch_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 5 }],
      },
      {
        id: 'c3',
        text: 'Können wir stattdessen reden? Ich möchte mehr über dich erfahren.',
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
      { speakerId: 'yuji', emotion: 'serious', text: 'Alles klar, auf geht\'s! Gib mir alles, was du hast!', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'Du und Yuji stellt euch im Innenhof gegenüber. Ein freundlicher Sparringskampf beginnt!' },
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
      { speakerId: 'yuji', emotion: 'happy', text: 'Das war unglaublich! Du bist wirklich etwas Besonderes!', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'happy', text: 'Ich glaube, wir haben uns wirklich durch den Kampf verstanden. Das ist die beste Art, jemanden kennenzulernen!', portraitSide: 'left' },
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
      { speakerId: 'yuji', emotion: 'happy', text: 'Klar! Vielleicht kannst du mir ein paar Tipps geben!', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'Du beobachtest Yuji beim Training. Seine rohe Kraft ist atemberaubend — jeder Schlag trägt enorme Fluchenergie.' },
      { speakerId: 'yuji', emotion: 'serious', text: 'Was denkst du? Ich arbeite noch an meinem Black-Flash-Timing...', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Deine physische Kraft ist erstaunlich. Du brauchst nur mehr Technik.',
        nextSceneId: 'tokyo_arrival_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 6 }],
      },
      {
        id: 'c2',
        text: 'Du bist schon unglaublich. Denk nicht zu viel nach.',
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
      { speakerId: 'yuji', emotion: 'happy', text: 'Oh! Ja, klar! Ich rede gerne.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'neutral', text: 'Ich möchte Menschen einen würdigen Tod geben. Das ist mein Gelübde als Zauberer.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'serious', text: 'Mein Großvater hat mir kurz vor seinem Tod gesagt — umgib dich mit Menschen und stirb mit ihnen an deiner Seite.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Das ist eine wunderschöne Sichtweise. Ich respektiere das.',
        nextSceneId: 'tokyo_arrival_001',
        effects: [{ type: 'add_relationship', target: 'yuji', value: 12 }],
      },
      {
        id: 'c2',
        text: 'Ich möchte immer an deiner Seite kämpfen.',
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
      { speakerId: 'yuji', emotion: 'happy', text: 'Ja... ich auch.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'serious', text: 'Was auch immer in dieser Welt der Flüche passiert — ich bin froh, dass du hier bist.', portraitSide: 'left' },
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
      { speakerId: 'megumi', emotion: 'neutral', text: 'Du schon wieder. Was willst du?', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Kannst du mir von der Zehn-Schatten-Technik erzählen?',
        nextSceneId: 'tokyo_megumi_technique_001',
        effects: [{ type: 'add_relationship', target: 'megumi', value: 5 }],
      },
      {
        id: 'c2',
        text: 'Ich wollte nur nach dir sehen.',
        nextSceneId: 'tokyo_megumi_talk_001',
        effects: [{ type: 'add_relationship', target: 'megumi', value: 8 }],
        requiresRelationship: { npcId: 'megumi', minScore: 15 },
      },
      {
        id: 'c3',
        text: 'Nichts Besonderes. Ich wandere nur herum.',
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
      { speakerId: 'megumi', emotion: 'neutral', text: 'Die Zehn-Schatten-Technik... sie erlaubt mir, Shikigami aus Schatten mithilfe meiner Hände als Medium zu beschwören.', portraitSide: 'right' },
      { speakerId: 'megumi', emotion: 'serious', text: 'Jeder Shikigami muss unterworfen werden, bevor er eingesetzt werden kann. Manche habe ich noch nicht gemeistert.', portraitSide: 'right' },
      { speakerId: 'megumi', emotion: 'neutral', text: 'Das letzte Ziel ist jedoch der Chimären-Schattengarten — eine Domäne aus unendlichem Schatten.', portraitSide: 'right' },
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
      { speakerId: 'megumi', emotion: 'surprised', text: '...Nach mir sehen?', portraitSide: 'right' },
      { speakerId: 'megumi', emotion: 'neutral', text: 'Mir geht\'s gut. Das tut es immer.', portraitSide: 'right' },
      { speakerId: 'narrator', text: 'In seiner Stimme liegt ein leichtes Aufweichen. Er scheint... berührt, auch wenn er es nicht zeigt.' },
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
      { speakerId: 'nobara', emotion: 'serious', text: 'Oh, du bist es. Was gibt\'s?', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Wollen wir zusammen trainieren? Ich würde gerne deine Technik in Aktion sehen.',
        nextSceneId: 'tokyo_nobara_training_001',
        effects: [{ type: 'add_relationship', target: 'nobara', value: 8 }],
      },
      {
        id: 'c2',
        text: 'Lass uns in die Stadt. Ich möchte Tokio sehen.',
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
      { speakerId: 'nobara', emotion: 'serious', text: 'Ha! Du willst die Strohpuppen-Technik sehen? Na gut. Schau genau hin.', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'Nobara treibt einen Nagel durch eine Strohpuppe — die Trainingsattrappe auf der anderen Seite des Hofes zuckt zusammen und explodiert.' },
      { speakerId: 'nobara', emotion: 'smiling', text: 'Resonanz. Der Nagel verbindet mich durch Fluchenergie mit dem Ziel. Schön, oder?', portraitSide: 'left' },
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
      { speakerId: 'nobara', emotion: 'happy', text: 'JA! Endlich jemand, der etwas Spaßiges machen will!', portraitSide: 'left' },
      { speakerId: 'nobara', emotion: 'smiling', text: 'Weißt du, die Leute denken, Zauberer zu sein bedeutet, aufs Leben zu verzichten. Das glaube ich nicht.', portraitSide: 'left' },
      { speakerId: 'nobara', emotion: 'serious', text: 'Ich kämpfe, weil ich mein Leben liebe. Jeden Moment davon. Das ist meine Stärke.', portraitSide: 'left' },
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
      { speakerId: 'narrator', text: 'Du trainierst allein im Innenhof und treibst deinen Körper und deine Fluchenergie an ihre Grenzen.' },
      { speakerId: 'narrator', text: 'Die Sonne geht unter, als du fertig bist. Deine Stärke ist gewachsen.' },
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
      { speakerId: 'gojo', emotion: 'smiling', text: 'Noch am Leben, wie ich sehe. Du machst dich besser als die meisten Erstklässler.', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Gojo-Sensei, können Sie mir etwas beibringen?',
        nextSceneId: 'tokyo_gojo_lesson_001',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 6 }],
      },
      {
        id: 'c2',
        text: 'Sensei, was bedeutet es wirklich, der Stärkste zu sein?',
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
      { speakerId: 'gojo', emotion: 'serious', text: 'Dir etwas beibringen? Klar. Hier ist die wichtigste Lektion:', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Technik allein rettet dich nicht. Domainerweiterung, Black Flash — nichts davon zählt, wenn du nicht 100% investiert bist.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'serious', text: 'Der Moment, in dem du zögerst, ist der Moment, in dem du stirbst. Zeig mir jetzt, was du gelernt hast.', portraitSide: 'right' },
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
      { speakerId: 'gojo', emotion: 'neutral', text: 'Der Stärkste...', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'serious', text: 'Das bedeutet niemals zu verlieren. Es bedeutet, dass du selbst wenn sich die Welt gegen dich wendet — allein stehst und gewinnst.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Aber es bedeutet auch, die zu beschützen, die dir wichtig sind. Das ist der Teil, über den niemand spricht.', portraitSide: 'right' },
    ],
    nextSceneId: 'tokyo_arrival_001',
    affinityChanges: { gojo: 5 },
  },
};
