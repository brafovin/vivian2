import type { Gender } from '../../types';
import { useGame } from '../../store/GameContext';

export function StepGender() {
  const { state, dispatch } = useGame();
  const selected = state.characterCreation.gender;

  const select = (g: Gender) => {
    dispatch({ type: 'UPDATE_CREATION_GENDER', payload: g });
  };

  return (
    <div className="space-y-6 screen-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-title text-jjk-white mb-2">Wähle dein Geschlecht</h2>
        <p className="text-jjk-gray">Wer wird den Weg eines Jujutsu-Zauberers gehen?</p>
      </div>
      <div className="flex gap-6 justify-center mt-8">
        {([['male', 'Männlich', '🧑'], ['female', 'Weiblich', '👧']] as [Gender, string, string][]).map(([g, label, emoji]) => (
          <button
            key={g}
            onClick={() => select(g)}
            className={`w-40 h-52 rounded-xl border-2 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer ${
              selected === g
                ? 'border-jjk-red bg-jjk-red/10 shadow-lg'
                : 'border-jjk-border bg-jjk-panel hover:border-jjk-gray'
            }`}
          >
            <span className="text-6xl">{emoji}</span>
            <span className="text-xl font-semibold text-jjk-white">{label}</span>
            {selected === g && <span className="text-jjk-red text-2xl">✓</span>}
          </button>
        ))}
      </div>
      <div className="flex justify-center mt-8">
        <button
          onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 2 })}
          disabled={!selected}
          className="px-8 py-3 bg-jjk-red text-white rounded-lg font-semibold disabled:opacity-40 hover:bg-jjk-red-light transition-colors"
        >
          Weiter →
        </button>
      </div>
    </div>
  );
}
