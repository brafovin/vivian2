import { useGame } from '../../store/GameContext';
import { npcCharacters } from '../../data/characters';
import { ProgressBar } from '../../components/ui/ProgressBar';

const TIER_LABELS: Record<string, { label: string; color: string }> = {
  stranger: { label: 'Fremder', color: '#888888' },
  acquaintance: { label: 'Bekannter', color: '#3498db' },
  friend: { label: 'Freund', color: '#27ae60' },
  close_friend: { label: 'Enger Freund', color: '#2ecc71' },
  best_friend: { label: 'Bester Freund', color: '#f0c040' },
  rival: { label: 'Rivale ⚔️', color: '#e74c3c' },
  enemy: { label: 'Feind 💢', color: '#c0392b' },
  crush: { label: 'Schwarm 💕', color: '#ff69b4' },
  partner: { label: 'Partner ❤️', color: '#ff1493' },
};

export function RelationshipScreen() {
  const { state, dispatch } = useGame();

  const npcs = [...npcCharacters].sort((a, b) => {
    const ra = state.relationships[a.id]?.score ?? 0;
    const rb = state.relationships[b.id]?.score ?? 0;
    return rb - ra;
  });

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col">
      <div className="bg-jjk-dark border-b border-jjk-border px-6 py-4 flex items-center justify-between">
        <h2 className="text-2xl font-title text-jjk-white">👥 Beziehungen</h2>
        <button
          onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'world_map' })}
          className="text-jjk-gray hover:text-jjk-white transition-colors text-sm"
        >
          ← Zurück zur Karte
        </button>
      </div>

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {npcs.map(npc => {
            const rel = state.relationships[npc.id];
            const score = rel?.score ?? 0;
            const tier = rel?.tier ?? 'stranger';
            const tierInfo = TIER_LABELS[tier] ?? TIER_LABELS.stranger;

            return (
              <div
                key={npc.id}
                className="bg-jjk-panel border border-jjk-border rounded-xl p-4 hover:border-jjk-gray transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold border-2 flex-shrink-0"
                    style={{ backgroundColor: npc.color + '33', borderColor: npc.color, color: npc.color }}
                  >
                    {npc.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-jjk-white truncate">{npc.name}</div>
                    <div className="text-xs text-jjk-gray truncate">{npc.title}</div>
                    <span
                      className="inline-block text-xs px-2 py-0.5 rounded-full mt-1 font-semibold"
                      style={{ backgroundColor: tierInfo.color + '22', color: tierInfo.color }}
                    >
                      {tierInfo.label}
                    </span>
                  </div>
                </div>

                <ProgressBar value={score} max={100} color={npc.color} label="Bindung" height="h-2" />

                <p className="text-xs text-jjk-gray mt-2 line-clamp-2">{npc.bio}</p>

                <div className="flex gap-2 mt-3 flex-wrap">
                  {npc.isRomanceable && score >= 60 && !rel?.isRomanceActive && tier !== 'partner' && (
                    <button
                      onClick={() => dispatch({ type: 'TRIGGER_ROMANCE', payload: npc.id })}
                      className="text-xs px-2 py-1 bg-pink-900/30 border border-pink-800/50 text-pink-300 rounded hover:border-pink-500 transition-colors"
                    >
                      💕 Romantik
                    </button>
                  )}
                  {!rel?.isRival && !rel?.isEnemy && score >= 15 && tier !== 'partner' && (
                    <button
                      onClick={() => dispatch({ type: 'SET_RIVAL', payload: npc.id })}
                      className="text-xs px-2 py-1 bg-jjk-red/10 border border-jjk-red/40 text-jjk-red rounded hover:border-jjk-red transition-colors"
                    >
                      ⚔️ Rivale
                    </button>
                  )}
                  {rel?.isRomanceActive && score >= 85 && tier !== 'partner' && (
                    <button
                      onClick={() => dispatch({ type: 'COMPLETE_CONFESSION', payload: npc.id })}
                      className="text-xs px-2 py-1 bg-pink-900/40 border border-pink-600/50 text-pink-300 rounded hover:border-pink-400 transition-colors"
                    >
                      ❤️ Geständnis
                    </button>
                  )}
                </div>

                {score < 10 && (
                  <p className="text-xs text-jjk-gray/60 mt-2 italic">Besuche sie/ihn, um eine Bindung aufzubauen.</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
