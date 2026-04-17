import { useGame } from '../../store/GameContext';
import { starterTechniques } from '../../data/cursedTechniques';

export function StepTechnique() {
  const { state, dispatch } = useGame();
  const selected = state.characterCreation.techniqueId;

  return (
    <div className="space-y-6 screen-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-title text-jjk-white mb-2">Wähle deine Fluch-Technik</h2>
        <p className="text-jjk-gray">Jeder Zauberer wird mit einer einzigartigen angeborenen Technik geboren. Wähle deine.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 max-h-[52vh] overflow-y-auto pr-1">
        {starterTechniques.map(t => (
          <button
            key={t.id}
            onClick={() => dispatch({ type: 'UPDATE_CREATION_TECHNIQUE', payload: t.id })}
            className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
              selected === t.id
                ? 'border-jjk-purple bg-jjk-purple/10'
                : 'border-jjk-border bg-jjk-panel hover:border-jjk-gray'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{t.emoji}</span>
                <span className="font-semibold text-jjk-white">{t.name}</span>
              </div>
              <div className="flex gap-3 text-xs">
                <span className="text-jjk-red">Schaden: {t.basePower}</span>
                <span className="text-jjk-blue-light">FE: {t.ceCost}</span>
                {t.statusEffect && <span className="text-jjk-gold">⚡ {t.statusEffect}</span>}
              </div>
            </div>
            <p className="text-xs text-jjk-gray">{t.description}</p>
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 3 })} className="px-6 py-2 text-jjk-gray hover:text-jjk-white transition-colors">← Zurück</button>
        <button
          onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 5 })}
          disabled={!selected}
          className="px-8 py-3 bg-jjk-purple text-white rounded-lg font-semibold disabled:opacity-40 hover:bg-jjk-purple-light transition-colors"
        >
          Weiter →
        </button>
      </div>
    </div>
  );
}
