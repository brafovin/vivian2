import type { SceneRegistry } from '../../types';

export const kyotoScenes: SceneRegistry = {
  kyoto_arrival_001: {
    id: 'kyoto_arrival_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'narrator', text: 'Du kommst an der Kyotoer Jujutsu-Oberschule an. Die Atmosphäre hier ist formeller, traditioneller.' },
    ],
    choices: [
      { id: 'c1', text: 'Todo suchen', nextSceneId: 'kyoto_todo_intro_001' },
      { id: 'c2', text: 'Maki suchen', nextSceneId: 'kyoto_maki_intro_001' },
      { id: 'c3', text: 'Im Kyoto-Innenhof trainieren', nextSceneId: 'kyoto_training_001' },
    ],
  },

  kyoto_todo_intro_001: {
    id: 'kyoto_todo_intro_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'todo', emotion: 'happy', text: 'DU! Ich habe auf einen würdigen Gegner gewartet!', portraitSide: 'left' },
      { speakerId: 'todo', emotion: 'serious', text: 'Aber zuerst — was ist dein Typ? Bei Frauen... oder Männern, egal. Jemand, dem du dein Herz widmen würdest!', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Jemand mit Stärke — nicht nur physisch, sondern im Geist.',
        nextSceneId: 'kyoto_todo_bestfriend_001',
        effects: [{ type: 'add_relationship', target: 'todo', value: 20 }],
      },
      {
        id: 'c2',
        text: 'Jemanden Freundliches, das nie aufgibt.',
        nextSceneId: 'kyoto_todo_bestfriend_001',
        effects: [{ type: 'add_relationship', target: 'todo', value: 15 }],
      },
      {
        id: 'c3',
        text: 'Das ist... eine seltsame Frage.',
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
      { speakerId: 'todo', emotion: 'happy', text: 'GROSSARTIG! Diese Antwort! Wir haben denselben Typ!', portraitSide: 'left' },
      { speakerId: 'todo', emotion: 'serious', text: 'Du und ich — wir sind ab diesem Moment BESTE FREUNDE!', portraitSide: 'left' },
      { speakerId: 'narrator', text: 'Todo klopft dir auf die Schulter mit einer Kraft, die deine Knochen erschüttert.' },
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
      { speakerId: 'todo', emotion: 'angry', text: 'Eine seltsame Frage?! Du hast keine Leidenschaft! Absolut erbärmlich!', portraitSide: 'left' },
      { speakerId: 'todo', emotion: 'serious', text: 'Wir reden wieder, wenn du herausgefunden hast, was du vom Leben willst.', portraitSide: 'left' },
    ],
    nextSceneId: 'kyoto_arrival_001',
  },

  kyoto_maki_intro_001: {
    id: 'kyoto_maki_intro_001',
    type: 'dialogue',
    locationId: 'kyoto_jujutsu_high',
    backgroundKey: 'bg_kyoto_school',
    lines: [
      { speakerId: 'maki', emotion: 'neutral', text: 'Du bist bis nach Kyoto gekommen. Was willst du?', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Ich möchte mit dir trainieren. Deine Waffenkünste sind außergewöhnlich.',
        nextSceneId: 'kyoto_maki_training_001',
        effects: [{ type: 'add_relationship', target: 'maki', value: 10 }],
      },
      {
        id: 'c2',
        text: 'Wie bist du so stark geworden ohne Fluchenergie?',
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
      { speakerId: 'maki', emotion: 'serious', text: 'Training? Na gut. Aber halt dich nicht zurück, nur weil ich keine Fluchenergie habe.', portraitSide: 'right' },
      { speakerId: 'narrator', text: 'Du kämpfst mit Maki. Ihre Geschwindigkeit und Präzision sind außergewöhnlich — sie liest jeden deiner Züge.' },
      { speakerId: 'maki', emotion: 'neutral', text: 'Nicht schlecht. Du bist es wert, mit dir zu trainieren.', portraitSide: 'right' },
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
      { speakerId: 'maki', emotion: 'serious', text: 'Der Zenin-Clan hat mich wie Dreck behandelt, weil ich ohne Fluchenergie geboren wurde.', portraitSide: 'right' },
      { speakerId: 'maki', emotion: 'angry', text: 'Also habe ich härter trainiert als alle anderen. Ich werde beweisen, dass Fluchenergie nur eine Krücke ist.', portraitSide: 'right' },
      { speakerId: 'maki', emotion: 'neutral', text: 'Was dich stark macht, ist das, was in dir steckt. Vergiss das nie.', portraitSide: 'right' },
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
      { speakerId: 'narrator', text: 'Du trainierst im Kyoto-Innenhof. Die andere Umgebung fordert deinen Körper auf neue Weise heraus.' },
    ],
    nextSceneId: 'kyoto_arrival_001',
  },
};
