import type { SceneRegistry } from '../../types';

export const animalScenes: SceneRegistry = {
  forest_arrival_001: {
    id: 'forest_arrival_001',
    type: 'narration',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'Der Waldrand von Tokio. Fluchenergie strömt hier, aber auch ein seltsames Gefühl der Ruhe.' },
      { speakerId: 'narrator', text: 'Zwischen den Bäumen spürst du die Anwesenheit ungewöhnlicher Wesen.' },
    ],
    choices: [
      { id: 'c1', text: 'Nach einem Tierbegleiter suchen', nextSceneId: 'forest_choose_animal' },
      { id: 'c2', text: 'Im Wald trainieren', nextSceneId: 'forest_training_001' },
      { id: 'c3', text: 'Nach Fluchgeistern suchen', nextSceneId: 'forest_combat_001' },
    ],
  },

  forest_choose_animal: {
    id: 'forest_choose_animal',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'Während du durch den Wald gehst, beobachten dich mehrere Tiere mit ungewöhnlicher Intelligenz...' },
    ],
    choices: [
      { id: 'c1', text: 'Der schwarzen Katze nähern', nextSceneId: 'animal_black_cat_adopt' },
      { id: 'c2', text: 'Dem großen Wolf nähern', nextSceneId: 'animal_wolf_adopt' },
      { id: 'c3', text: 'Nach dem Adler oben schauen', nextSceneId: 'animal_eagle_adopt' },
      { id: 'c4', text: 'Der Fuchsspur folgen', nextSceneId: 'animal_fox_adopt' },
    ],
  },

  animal_black_cat_adopt: {
    id: 'animal_black_cat_adopt',
    type: 'dialogue',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'Eine schlanke schwarze Katze tritt hinter einem Baum hervor. Ihre Augen leuchten schwach — Fluchenergie resoniert in ihr.' },
      { speakerId: 'narrator', text: 'Sie neigt den Kopf und starrt dich an, als würde sie deinen Wert einschätzen.' },
      { speakerId: 'narrator', text: 'Langsam läuft sie zu deinen Füßen und setzt sich.' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Ich werde mich um dich kümmern. Wie soll ich dich nennen?',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'black_cat' }],
      },
      {
        id: 'c2',
        text: 'Vorerst nicht.',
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
      { speakerId: 'narrator', text: 'Ein großer silbergrauer Wolf beobachtet dich zwischen den Bäumen. Er ist riesig — größer als jeder normale Wolf.' },
      { speakerId: 'narrator', text: 'Sein Fell kräuselt sich mit schwacher dunkler Energie. Doch seine Augen zeigen keine Bosheit — nur eine durchdringende Einschätzung.' },
      { speakerId: 'narrator', text: 'Der Wolf nähert sich. Er senkt den Kopf in einer Geste des... Respekts?' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Ich nehme deine Begleitung an.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'wolf' }],
      },
      {
        id: 'c2',
        text: 'Vorerst nicht.',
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
      { speakerId: 'narrator', text: 'Hoch oben kreist ein Adler mit mitternachtsschwarzen Schwingen. Er steigt mit erschreckender Geschwindigkeit herab und landet auf einem nahen Ast.' },
      { speakerId: 'narrator', text: 'Seine Augen sind golden, scharf wie Klingen. Als er dich ansieht, spürst du, dass er durch alles hindurchsieht.' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Deinen Arm ausstrecken. Lass ihn zu dir kommen.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'eagle' }],
      },
      {
        id: 'c2',
        text: 'Vorerst nicht.',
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
      { speakerId: 'narrator', text: 'Du folgst schwachen Pfoten-Abdrücken durch das Unterholz, bis du einen Fuchs mit neun schwachen Schwänzen in einer Lichtung findest.' },
      { speakerId: 'narrator', text: 'Er ist klein und zierlich — aber die Fluchenergie, die er ausstrahlt, ist uralt und seltsam.' },
      { speakerId: 'narrator', text: 'Er spricht — nicht in Worten, aber du verstehst: "Ich habe auf jemanden wie dich gewartet."' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Ich nehme es an. Geh mit mir.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'fox' }],
      },
      {
        id: 'c2',
        text: 'Vorerst nicht.',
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
      { speakerId: 'narrator', text: 'Ein weißer Tiger materialisiert sich aus dem Morgennebel. Sein Fell leuchtet mit einem inneren Licht.' },
      { speakerId: 'narrator', text: 'Dort, wo er geht, scheint die dunkle Fluchenergie in der Luft aufzulösen.' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Vor ihm niederknien aus Respekt.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'white_tiger' }],
      },
      {
        id: 'c2',
        text: 'Vorerst nicht.',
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
      { speakerId: 'narrator', text: 'Tief im Wald findest du eine Höhle. Darin schläft ein kleiner Drache aus verdichteter Fluchenergie.' },
      { speakerId: 'narrator', text: 'Er öffnet ein Auge. Er sieht deine Fluchenergie und lässt ein kleines Puff dunkler Flamme aus — Begrüßung? Warnung? Beides?' },
    ],
    choices: [
      {
        id: 'c1',
        text: 'Zeige ihm deine Fluchenergie als Zeichen des Vertrauens.',
        nextSceneId: 'forest_arrival_001',
        effects: [{ type: 'set_flag', target: 'adopt_animal', value: 'cursed_dragon' }],
      },
      {
        id: 'c2',
        text: 'Vorerst nicht.',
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
      { speakerId: 'narrator', text: 'Du trainierst zwischen den alten Bäumen. Die natürliche Fluchenergie hier beschleunigt dein Wachstum.' },
    ],
    nextSceneId: 'forest_arrival_001',
  },

  forest_combat_001: {
    id: 'forest_combat_001',
    type: 'combat_trigger',
    locationId: 'forest_outskirts',
    backgroundKey: 'bg_forest',
    lines: [
      { speakerId: 'narrator', text: 'Ein Waldfluchgeist taucht aus den Bäumen auf!' },
    ],
    combatEnemyId: 'forest_spirit',
    nextSceneId: 'forest_arrival_001',
  },
};
