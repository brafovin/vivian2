import type { HairStyle, HairColor, EyeColor, SkinTone, HeightCategory, StyleType } from '../../types';
import { useGame } from '../../store/GameContext';

type Option<T> = { value: T; label: string; emoji: string };

const hairStyles: Option<HairStyle>[] = [
  { value: 'short', label: 'Short', emoji: '💈' },
  { value: 'long', label: 'Long', emoji: '💇' },
  { value: 'spiky', label: 'Spiky', emoji: '🦔' },
  { value: 'braided', label: 'Braided', emoji: '🧶' },
  { value: 'shaved', label: 'Shaved', emoji: '🪒' },
  { value: 'ponytail', label: 'Ponytail', emoji: '🎀' },
];
const hairColors: Option<HairColor>[] = [
  { value: 'black', label: 'Black', emoji: '⬛' },
  { value: 'brown', label: 'Brown', emoji: '🟫' },
  { value: 'pink', label: 'Pink', emoji: '🌸' },
  { value: 'white', label: 'White', emoji: '⬜' },
  { value: 'red', label: 'Red', emoji: '🔴' },
  { value: 'blonde', label: 'Blonde', emoji: '🌟' },
  { value: 'blue', label: 'Blue', emoji: '🔵' },
];
const eyeColors: Option<EyeColor>[] = [
  { value: 'brown', label: 'Brown', emoji: '🟫' },
  { value: 'black', label: 'Black', emoji: '⚫' },
  { value: 'blue', label: 'Blue', emoji: '🔵' },
  { value: 'green', label: 'Green', emoji: '🟢' },
  { value: 'red', label: 'Red', emoji: '🔴' },
  { value: 'gold', label: 'Gold', emoji: '🌕' },
  { value: 'heterochromia', label: 'Hetero', emoji: '👁️' },
];
const skinTones: Option<SkinTone>[] = [
  { value: 'fair', label: 'Fair', emoji: '🏻' },
  { value: 'light', label: 'Light', emoji: '🏼' },
  { value: 'medium', label: 'Medium', emoji: '🏽' },
  { value: 'tan', label: 'Tan', emoji: '🏽' },
  { value: 'dark', label: 'Dark', emoji: '🏾' },
  { value: 'deep', label: 'Deep', emoji: '🏿' },
];
const heights: Option<HeightCategory>[] = [
  { value: 'short', label: 'Short', emoji: '🤏' },
  { value: 'average', label: 'Average', emoji: '🧍' },
  { value: 'tall', label: 'Tall', emoji: '🏔️' },
];
const styles: Option<StyleType>[] = [
  { value: 'uniform', label: 'Uniform', emoji: '👔' },
  { value: 'casual', label: 'Casual', emoji: '👕' },
  { value: 'traditional', label: 'Traditional', emoji: '👘' },
  { value: 'streetwear', label: 'Street', emoji: '🧥' },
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
        <h2 className="text-2xl font-title text-jjk-white mb-2">Customize Appearance</h2>
        <p className="text-jjk-gray">Shape the sorcerer the world will come to know.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-h-[50vh] overflow-y-auto pr-2">
        <OptionGrid label="Hair Style" options={hairStyles} selected={app.hairStyle} onSelect={v => update({ hairStyle: v })} />
        <OptionGrid label="Hair Color" options={hairColors} selected={app.hairColor} onSelect={v => update({ hairColor: v })} />
        <OptionGrid label="Eye Color" options={eyeColors} selected={app.eyeColor} onSelect={v => update({ eyeColor: v })} />
        <OptionGrid label="Skin Tone" options={skinTones} selected={app.skinTone} onSelect={v => update({ skinTone: v })} />
        <OptionGrid label="Height" options={heights} selected={app.height} onSelect={v => update({ height: v })} />
        <OptionGrid label="Style" options={styles} selected={app.style} onSelect={v => update({ style: v })} />
      </div>

      <div className="flex justify-between mt-4">
        <button onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 1 })} className="px-6 py-2 text-jjk-gray hover:text-jjk-white transition-colors">← Back</button>
        <button
          onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 3 })}
          disabled={!isComplete}
          className="px-8 py-3 bg-jjk-red text-white rounded-lg font-semibold disabled:opacity-40 hover:bg-jjk-red-light transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
