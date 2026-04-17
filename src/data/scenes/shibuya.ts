import type { SceneRegistry } from '../../types';

export const shibuyaScenes: SceneRegistry = {
  shibuya_arrival_001: {
    id: 'shibuya_arrival_001',
    type: 'narration',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'narrator', text: 'Shibuya. Ein Vorhang aus Fluchenergie hat sich gesenkt und tausende Zivilisten eingesperrt.' },
      { speakerId: 'narrator', text: 'Die Luft ist schwer vor Entsetzen. Umgestaltete Menschen treiben in den Straßen ihr Unwesen.' },
      { speakerId: 'narrator', text: 'Dies ist das Shibuya-Vorfall — der größte koordinierte Fluchgeist-Angriff in der Geschichte.' },
    ],
    choices: [
      { id: 'c1', text: 'Nanami finden und bei der Koordination helfen', nextSceneId: 'shibuya_nanami_001' },
      { id: 'c2', text: 'Durch die fluchbefallenen Straßen kämpfen', nextSceneId: 'shibuya_combat_001' },
      { id: 'c3', text: 'Nach Yuji suchen — er muss hier sein', nextSceneId: 'shibuya_yuji_001' },
    ],
    requiredFlags: { met_gojo: true },
  },

  shibuya_nanami_001: {
    id: 'shibuya_nanami_001',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'nanami', emotion: 'serious', text: 'Du bist hier. Gut. Wir brauchen jeden fähigen Zauberer.', portraitSide: 'right' },
      { speakerId: 'nanami', emotion: 'neutral', text: 'Tausende von Zivilisten sind innerhalb des Vorhangs gefangen. Ihre Rettung hat Priorität.', portraitSide: 'right' },
      { speakerId: 'nanami', emotion: 'serious', text: 'Ich übernehme die Führung. Bleib in der Nähe und werde nicht leichtsinnig.', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Verstanden. Auf geht\'s, Nanami-san.',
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
      { speakerId: 'narrator', text: 'Eine Gruppe umgestalteter Menschen stürmt aus den Schatten auf dich zu!' },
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
      { speakerId: 'narrator', text: 'Der umgestaltete Mensch ist exorziert. Weitere werden kommen.' },
    ],
    nextSceneId: 'shibuya_arrival_001',
  },

  shibuya_yuji_001: {
    id: 'shibuya_yuji_001',
    type: 'dialogue',
    locationId: 'shibuya',
    backgroundKey: 'bg_shibuya',
    lines: [
      { speakerId: 'yuji', emotion: 'serious', text: 'Du bist hier! Ich bin froh... und besorgt.', portraitSide: 'left' },
      { speakerId: 'yuji', emotion: 'angry', text: 'Mahito ist hier. Er steckt hinter dem meisten davon. Wir müssen ihn aufhalten.', portraitSide: 'left' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Lass uns ihn gemeinsam zur Strecke bringen.',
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
      { speakerId: 'mahito', emotion: 'happy', text: 'Oh? Noch ein Zauberer. Wie aufregend! Ich teste gerne neue Menschen.', portraitSide: 'right' },
      { speakerId: 'mahito', emotion: 'smiling', text: 'Deine Seele... sie ist interessant. Ich frage mich, welche Form sie innen hat.', portraitSide: 'right' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Ich werde dich hier und jetzt vernichten.',
        nextSceneId: 'shibuya_mahito_combat_001',
        effects: [{ type: 'set_flag', target: 'confronted_mahito', value: true }],
      },
      {
        id: 'c2',
        text: '(Ruhig bleiben. Direkter Angriff könnte tödlich sein.)',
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
      { speakerId: 'mahito', emotion: 'happy', text: 'Jetzt macht es Spaß!', portraitSide: 'right' },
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
      { speakerId: 'narrator', text: 'Mahito zieht sich zurück, seine Form flackert. Du hast diesen Austausch gewonnen.' },
      { speakerId: 'yuji', emotion: 'serious', text: 'Er wird zurückkommen. Aber du hast es geschafft — du hast ihn wirklich verletzt!', portraitSide: 'left' },
    ],
    nextSceneId: 'shibuya_arrival_001',
    affinityChanges: { yuji: 8 },
    onEnterEffects: [{ type: 'set_flag', target: 'defeated_mahito_once', value: true }],
  },
};
