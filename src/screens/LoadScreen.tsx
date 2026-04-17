import { useGame } from '../store/GameContext';
import { getSaveSlotMeta } from '../utils/saveLoad';
import { locationById } from '../data/locations';

export function LoadScreen() {
  const { state, dispatch } = useGame();
  const slots = getSaveSlotMeta([1, 2, 3]);

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-title text-jjk-white mb-2 text-center">Spiel laden</h2>
        <p className="text-jjk-gray text-center mb-8">Setze deine Reise als Zauberer fort.</p>

        <div className="space-y-4">
          {slots.map((slot, idx) => {
            const slotNum = idx + 1;
            return (
              <div key={slotNum} className="bg-jjk-panel border border-jjk-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-jjk-gray text-sm">Slot {slotNum}</span>
                  {slot && (
                    <button
                      onClick={() => dispatch({ type: 'DELETE_SAVE', payload: slotNum })}
                      className="text-xs text-jjk-red hover:text-jjk-red-light"
                    >
                      🗑 Löschen
                    </button>
                  )}
                </div>

                {slot ? (
                  <>
                    <div className="mb-3">
                      <div className="font-semibold text-jjk-white">{slot.playerName}</div>
                      <div className="text-xs text-jjk-gray">
                        Level {slot.level} · {locationById(slot.locationId)?.name ?? slot.locationId}
                      </div>
                    </div>
                    <button
                      onClick={() => dispatch({ type: 'LOAD_GAME', payload: slotNum })}
                      className="w-full py-2 bg-jjk-red text-white rounded-lg hover:bg-jjk-red-light transition-colors text-sm"
                    >
                      Laden →
                    </button>
                  </>
                ) : (
                  <div className="text-jjk-gray/50 text-sm text-center py-2">Leer</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Save current game if playing */}
        {state.player && (
          <div className="mt-6 space-y-2">
            <p className="text-jjk-gray text-sm text-center mb-3">Aktuelles Spiel speichern:</p>
            {[1, 2, 3].map(slotNum => (
              <button
                key={slotNum}
                onClick={() => dispatch({ type: 'SAVE_GAME', payload: slotNum })}
                className="w-full py-2 bg-jjk-panel border border-jjk-border text-jjk-white rounded-lg hover:border-jjk-red transition-colors text-sm"
              >
                In Slot {slotNum} speichern
              </button>
            ))}
          </div>
        )}

        <button
          onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: state.player ? 'world_map' : 'title' })}
          className="w-full mt-6 py-2 text-jjk-gray hover:text-jjk-white transition-colors text-sm"
        >
          ← Zurück
        </button>
      </div>
    </div>
  );
}
