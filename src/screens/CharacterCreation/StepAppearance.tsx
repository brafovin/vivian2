import type { HairStyle, HairColor, EyeColor, SkinTone, HeightCategory, StyleType } from '../../types';
import { useGame } from '../../store/GameContext';

type Option<T> = { value: T; label: string; emoji: string };

const hairStyles: Option<HairStyle>[] = [
  { value: 'short', label: 'Kurz', emoji: '💈' },
  { value: 'long', label: 'Lang', emoji: '💇' },
  { value: 'spiky', label: 'Stachelig', emoji: '🦔' },
  { value: 'braided', label: 'Geflochten', emoji: '🧶' },
  { value: 'shaved', label: 'Rasiert', emoji: '🪒' },
  { value: 'ponytail', label: 'Pferdeschwanz', emoji: '🎀' },
];
const hairColors: Option<HairColor>[] = [
  { value: 'black', label: 'Schwarz', emoji: '⬛' },
  { value: 'brown', label: 'Braun', emoji: '🟫' },
  { value: 'pink', label: 'Pink', emoji: '🌸' },
  { value: 'white', label: 'Weiß', emoji: '⬜' },
  { value: 'red', label: 'Rot', emoji: '🔴' },
  { value: 'blonde', label: 'Blond', emoji: '🌟' },
  { value: 'blue', label: 'Blau', emoji: '🔵' },
];
const eyeColors: Option<EyeColor>[] = [
  { value: 'brown', label: 'Braun', emoji: '🟫' },
  { value: 'black', label: 'Schwarz', emoji: '⚫' },
  { value: 'blue', label: 'Blau', emoji: '🔵' },
  { value: 'green', label: 'Grün', emoji: '🟢' },
  { value: 'red', label: 'Rot', emoji: '🔴' },
  { value: 'gold', label: 'Gold', emoji: '🌕' },
  { value: 'heterochromia', label: 'Heterochromie', emoji: '👁️' },
];
const skinTones: Option<SkinTone>[] = [
  { value: 'fair', label: 'Sehr hell', emoji: '🏻' },
  { value: 'light', label: 'Hell', emoji: '🏼' },
  { value: 'medium', label: 'Mittel', emoji: '🏽' },
  { value: 'tan', label: 'Gebräunt', emoji: '🏽' },
  { value: 'dark', label: 'Dunkel', emoji: '🏾' },
  { value: 'deep', label: 'Sehr dunkel', emoji: '🏿' },
];
const heights: Option<HeightCategory>[] = [
  { value: 'short', label: 'Klein', emoji: '🤏' },
  { value: 'average', label: 'Mittelgroß', emoji: '🧍' },
  { value: 'tall', label: 'Groß', emoji: '🏔️' },
];
const styles: Option<StyleType>[] = [
  { value: 'uniform', label: 'Uniform', emoji: '👔' },
  { value: 'casual', label: 'Lässig', emoji: '👕' },
  { value: 'traditional', label: 'Traditionell', emoji: '👘' },
  { value: 'streetwear', label: 'Streetwear', emoji: '🧥' },
  { value: 'formal', label: 'Formal', emoji: '🥋' },
];

function OptionGrid<T extends string>({
  options, selected, onSelect, label,
}: { options: Option<T>[]; selected?: T; onSelect: (v: T) => void; label: string }) {
  return (
    <div>
      <div className="text-sm text-jjk-gray mb-2">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={String(opt.value)}
            onClick={() => onSelect(opt.value)}
            className={`px-3 py-2 rounded-lg border text-sm flex items-center gap-1 cursor-pointer transition-all ${
              selected === opt.value
                ? 'border-jjk-red bg-jjk-red/20 text-jjk-white'
                : 'border-jjk-border bg-jjk-panel text-jjk-gray hover:border-jjk-gray'
            }`}
          >
            <span>{opt.emoji}</span>
            <span>{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function StepAppearance() {
  const { state, dispatch } = useGame();
  const app = state.characterCreation.appearance;

  const update = (partial: object) => dispatch({ type: 'UPDATE_CREATION_APPEARANCE', payload: partial as any });

  const isComplete = app.hairStyle && app.hairColor && app.eyeColor && app.skinTone && app.height && app.style;

  return (
    <div className="space-y-5 screen-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-title text-jjk-white mb-2">Aussehen anpassen</h2>
        <p className="text-jjk-gray">Gestalte den Zauberer, den die Welt kennenlernen wird.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-h-[50vh] overflow-y-auto pr-2">
        <OptionGrid label="Frisur" options={hairStyles} selected={app.hairStyle} onSelect={v => update({ hairStyle: v })} />
        <OptionGrid label="Haarfarbe" options={hairColors} selected={app.hairColor} onSelect={v => update({ hairColor: v })} />
        <OptionGrid label="Augenfarbe" options={eyeColors} selected={app.eyeColor} onSelect={v => update({ eyeColor: v })} />
        <OptionGrid label="Hautton" options={skinTones} selected={app.skinTone} onSelect={v => update({ skinTone: v })} />
        <OptionGrid label="Größe" options={heights} selected={app.height} onSelect={v => update({ height: v })} />
        <OptionGrid label="Kleidungsstil" options={styles} selected={app.style} onSelect={v => update({ style: v })} />
      </div>

      <div className="flex justify-between mt-4">
        <button onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 1 })} className="px-6 py-2 text-jjk-gray hover:text-jjk-white transition-colors">← Zurück</button>
        <button
          onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 3 })}
          disabled={!isComplete}
          className="px-8 py-3 bg-jjk-red text-white rounded-lg font-semibold disabled:opacity-40 hover:bg-jjk-red-light transition-colors"
        >
          Weiter →
        </button>
      </div>
    </div>
  );
}
