import type { SceneRegistry } from '../../types';

export const prologueScenes: SceneRegistry = {
  prologue_001: {
    id: 'prologue_001',
    type: 'narration',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'In dieser Welt geben negative menschliche Emotionen — Trauer, Angst, Hass — Fluchgeistern das Leben.' },
      { speakerId: 'narrator', text: 'Diese Geister stellen der Menschheit aus dem Schatten heraus nach.' },
      { speakerId: 'narrator', text: 'Jujutsu-Zauberer — jene, die Fluchenergie wahrnehmen und bekämpfen können — sind die einzige Verteidigung der Menschheit.' },
      { speakerId: 'narrator', text: 'Heute kommt ein neuer Zauberer an der Tokioter Jujutsu-Oberschule an...' },
      { speakerId: 'narrator', text: 'Dieser Zauberer... bist du.' },
    ],
    nextSceneId: 'prologue_002',
  },

  prologue_002: {
    id: 'prologue_002',
    type: 'dialogue',
    locationId: 'tokyo_jujutsu_high',
    backgroundKey: 'bg_tokyo_school',
    lines: [
      { speakerId: 'narrator', text: 'Die Tore der Tokioter Jujutsu-Oberschule stehen vor dir. Die Luft selbst fühlt sich anders an — schwer vor Fluchenergie.' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Oh? Du musst der neue Schüler sein. Ich bin Gojo Satoru. Du hast wahrscheinlich von mir gehört.', portraitSide: 'right' },
      { speakerId: 'player', text: '(Der Mann vor dir strahlt eine absurde Menge Fluchenergie aus — selbst durch die Augenbinde hindurch.)' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Ich habe gehört, du bist der Stärkste.',
        nextSceneId: 'prologue_003a',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 8 }],
      },
      {
        id: 'c2',
        text: 'Ich bin nur hier, um zu trainieren.',
        nextSceneId: 'prologue_003b',
        effects: [{ type: 'add_relationship', target: 'gojo', value: 5 }],
      },
      {
        id: 'c3',
        text: 'Ich werde dich eines Tages übertreffen.',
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
      { speakerId: 'gojo', emotion: 'happy', text: 'Stimmt! Der Eine und Einzige! Ich mag es, dass du deine Fakten kennst.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Du wirst die anderen bald genug kennenlernen. Versuch nicht, in deiner ersten Woche zu sterben!', portraitSide: 'right' },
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
      { speakerId: 'gojo', emotion: 'neutral', text: 'Nur Training, hm? Das ist eine gute Einstellung. Die meisten, die hier Ruhm suchen, enden tot.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Triff die anderen im Innenhof. Deine Reise beginnt jetzt.', portraitSide: 'right' },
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
      { speakerId: 'gojo', emotion: 'surprised', text: 'Oh? Das ist etwas, das ich selten höre.', portraitSide: 'right' },
      { speakerId: 'gojo', emotion: 'smiling', text: 'Ich freue mich darauf. Werde stark. Die Welt braucht es.', portraitSide: 'right' },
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
      { speakerId: 'narrator', text: 'Im Innenhof findest du drei Schüler, die bereits versammelt sind.' },
      { speakerId: 'yuji', emotion: 'happy', text: 'Hey! Du musst der neue Schüler sein! Ich bin Yuji Itadori. Schön, dich kennenzulernen!', portraitSide: 'left' },
      { speakerId: 'megumi', emotion: 'neutral', text: 'Fushiguro Megumi. Komm mir nicht in die Quere und alles wird gut.', portraitSide: 'right' },
      { speakerId: 'nobara', emotion: 'serious', text: 'Kugisaki Nobara. Ich werde die Beste hier sein, das sei dir schon mal gesagt.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Schön, euch alle kennenzulernen. Lasst uns gemeinsam stark werden.',
        nextSceneId: 'prologue_005',
        effects: [
          { type: 'add_relationship', target: 'yuji', value: 10 },
          { type: 'add_relationship', target: 'megumi', value: 5 },
          { type: 'add_relationship', target: 'nobara', value: 8 },
        ],
      },
      {
        id: 'c2',
        text: 'Ich bin hier, um der Stärkste zu werden. Bleibt mir aus dem Weg.',
        nextSceneId: 'prologue_005',
        effects: [
          { type: 'add_relationship', target: 'yuji', value: 2 },
          { type: 'add_relationship', target: 'megumi', value: 3 },
          { type: 'add_relationship', target: 'nobara', value: -3 },
        ],
      },
      {
        id: 'c3',
        text: 'Ich freue mich darauf, zusammen mit euch zu trainieren.',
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
      { speakerId: 'narrator', text: 'Dein Leben als Jujutsu-Zauberer beginnt.' },
      { speakerId: 'narrator', text: 'Freundschaften zu schließen. Feinde zu besiegen. Macht zu erlangen.' },
      { speakerId: 'narrator', text: 'Die Welt der Flüche erwartet dich.' },
    ],
    nextSceneId: 'world_map_open',
    onEnterEffects: [{ type: 'set_flag', target: 'prologue_complete', value: true }],
  },
};
