import { useGame } from '../../store/GameContext';
import { locations } from '../../data/locations';
import { GradeBadge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';

export function WorldMapScreen() {
  const { state, dispatch } = useGame();
  const player = state.player;

  const isUnlocked = (loc: typeof locations[0]) => {
    if (!loc.unlockCondition) return true;
    return !!(player?.flags[loc.unlockCondition]);
  };

  const goToLocation = (locId: string, startSceneId: string) => {
    dispatch({ type: 'NAVIGATE_TO_LOCATION', payload: locId });
    dispatch({ type: 'START_SCENE', payload: startSceneId });
  };

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col">
      {player && (
        <div className="bg-jjk-dark border-b border-jjk-border px-6 py-3 flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-jjk-red/20 border border-jjk-red flex items-center justify-center font-title text-sm text-jjk-red font-bold">
              {player.name.charAt(0)}
            </div>
            <div>
              <div className="text-jjk-white font-semibold">{player.name}</div>
              <GradeBadge grade={player.progression.grade} small />
            </div>
          </div>
          <div className="flex gap-4 flex-1">
            <div className="w-32">
              <ProgressBar value={player.stats.hp} max={player.stats.maxHp} color="#c0392b" label="LP" height="h-2" />
            </div>
            <div className="w-32">
              <ProgressBar value={player.stats.cursedEnergy} max={player.stats.maxCursedEnergy} color="#6a0dad" label="FE" height="h-2" />
            </div>
            <div className="w-32">
              <ProgressBar value={player.progression.experience} max={player.progression.experienceToNext} color="#f0c040" label="EP" height="h-2" />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'relationship_hub' })}
              className="text-xs px-3 py-1.5 bg-jjk-panel border border-jjk-border rounded hover:border-jjk-gray transition-colors text-jjk-white"
            >
              👥 Beziehungen
            </button>
            <button
              onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'animal_hub' })}
              className="text-xs px-3 py-1.5 bg-jjk-panel border border-jjk-border rounded hover:border-jjk-gray transition-colors text-jjk-white"
            >
              🐾 Tiere
            </button>
            <button
              onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'inventory' })}
              className="text-xs px-3 py-1.5 bg-jjk-panel border border-jjk-border rounded hover:border-jjk-gray transition-colors text-jjk-white"
            >
              🎒 Inventar
            </button>
            <button
              onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'load_game' })}
              className="text-xs px-3 py-1.5 bg-jjk-panel border border-jjk-border rounded hover:border-jjk-gray transition-colors text-jjk-white"
            >
              💾 Speichern
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-title text-jjk-white mb-2">Weltkarte</h2>
          <p className="text-jjk-gray mb-6">Wähle dein Ziel. Jeder Ort birgt Kämpfe, Verbündete und Geschichten.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {locations.map(loc => {
              const unlocked = isUnlocked(loc);
              return (
                <button
                  key={loc.id}
                  onClick={() => unlocked && goToLocation(loc.id, loc.startingSceneId)}
                  disabled={!unlocked}
                  className={`p-5 rounded-xl border-2 text-left transition-all ${
                    unlocked
                      ? 'border-jjk-border hover:border-jjk-red bg-jjk-panel cursor-pointer hover:bg-jjk-red/5'
                      : 'border-jjk-border/30 bg-jjk-panel/30 cursor-not-allowed opacity-50'
                  } ${state.currentLocationId === loc.id ? 'border-jjk-red bg-jjk-red/10' : ''}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{loc.emoji}</span>
                    {!unlocked && <span className="text-xs text-jjk-gray bg-jjk-border/50 px-2 py-1 rounded">🔒 Gesperrt</span>}
                    {state.currentLocationId === loc.id && <span className="text-xs text-jjk-red bg-jjk-red/20 px-2 py-1 rounded">📍 Hier</span>}
                  </div>
                  <h3 className="font-title text-jjk-white text-lg mb-1">{loc.name}</h3>
                  <p className="text-xs text-jjk-gray mb-3">{loc.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    {loc.availableNPCIds.slice(0, 3).map(npcId => (
                      <span key={npcId} className="text-xs bg-jjk-border/50 text-jjk-gray px-2 py-0.5 rounded-full">
                        {npcId}
                      </span>
                    ))}
                    {loc.availableEnemyIds.length > 0 && (
                      <span className="text-xs bg-jjk-red/20 text-jjk-red px-2 py-0.5 rounded-full">
                        ⚔️ {loc.availableEnemyIds.length} Gegnertypen
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
