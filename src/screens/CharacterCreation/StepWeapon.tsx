import { useGame } from '../../store/GameContext';
import { weapons } from '../../data/weapons';

export function StepWeapon() {
  const { state, dispatch } = useGame();
  const selected = state.characterCreation.weaponId;

  return (
    <div className="space-y-6 screen-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-title text-jjk-white mb-2">Wähle deine Waffe</h2>
        <p className="text-jjk-gray">Deine Hauptwaffe bestimmt deinen Kampfstil.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-[52vh] overflow-y-auto pr-1">
        {weapons.map(w => (
          <button
            key={w.id}
            onClick={() => dispatch({ type: 'UPDATE_CREATION_WEAPON', payload: w.id })}
            className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
              selected === w.id
                ? 'border-jjk-red bg-jjk-red/10'
                : 'border-jjk-border bg-jjk-panel hover:border-jjk-gray'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{w.emoji}</span>
              <span className="font-semibold text-jjk-white">{w.name}</span>
            </div>
            <p className="text-xs text-jjk-gray mb-2">{w.description}</p>
            <div className="grid grid-cols-3 gap-1 text-xs">
              <div className="text-center">
                <div className="text-jjk-red font-bold">{w.baseDamage}</div>
                <div className="text-jjk-gray">SCHADEN</div>
              </div>
              <div className="text-center">
                <div className="text-jjk-purple-light font-bold">{w.ceMultiplier}x</div>
                <div className="text-jjk-gray">FE</div>
              </div>
              <div className="text-center">
                <div className="text-jjk-blue-light font-bold">{w.speedModifier}x</div>
                <div className="text-jjk-gray">TEMPO</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 2 })} className="px-6 py-2 text-jjk-gray hover:text-jjk-white transition-colors">← Zurück</button>
        <button
          onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 4 })}
          disabled={!selected}
          className="px-8 py-3 bg-jjk-red text-white rounded-lg font-semibold disabled:opacity-40 hover:bg-jjk-red-light transition-colors"
        >
          Weiter →
        </button>
      </div>
    </div>
  );
}
