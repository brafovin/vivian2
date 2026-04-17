import { useEffect, useRef } from 'react';
import { useGame } from '../../store/GameContext';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { techniqueById } from '../../data/cursedTechniques';
import { weaponById } from '../../data/weapons';
import { selectCanAnimalAct } from '../../store/selectors';

export function CombatScreen() {
  const { state, dispatch } = useGame();
  const combat = state.combat;
  const player = state.player;
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [combat?.log.length]);

  // Auto-trigger enemy turn after player acts
  useEffect(() => {
    if (combat?.phase === 'enemy_turn') {
      const t = setTimeout(() => dispatch({ type: 'ENEMY_TAKE_TURN' }), 900);
      return () => clearTimeout(t);
    }
  }, [combat?.phase]);

  if (!combat || !player) return null;

  const weapon = weaponById(player.weaponId);
  const canAnimal = selectCanAnimalAct(state);
  const activeAnimal = state.animals.find(a => a.id === player.activeAnimalId);

  const handleEndCombat = (outcome: 'victory' | 'defeat' | 'fled') => {
    dispatch({ type: 'END_COMBAT', payload: outcome });
    if (outcome === 'victory') {
      dispatch({ type: 'AWARD_EXPERIENCE', payload: combat.enemy.experienceReward });
    }
  };

  const isPlayerTurn = combat.phase === 'player_turn';
  const isOver = ['victory', 'defeat', 'fled'].includes(combat.phase);

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col">
      {/* Header */}
      <div className="bg-jjk-dark border-b border-jjk-border px-6 py-3 flex items-center justify-between">
        <span className="font-title text-jjk-red text-lg">⚔️ BATTLE</span>
        <span className="text-jjk-gray text-sm">Turn {combat.turn}</span>
      </div>

      {/* Black flash overlay */}
      {state.blackFlashActive && (
        <div className="fixed inset-0 pointer-events-none z-50 black-flash-overlay" />
      )}

      <div className="flex-1 flex flex-col md:flex-row gap-4 p-4">

        {/* Combat area */}
        <div className="flex-1 flex flex-col gap-4">

          {/* Enemy */}
          <div
            className="bg-jjk-panel border-2 rounded-xl p-5"
            style={{ borderColor: combat.enemy.color, boxShadow: `0 0 20px ${combat.enemy.color}33` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xl font-title" style={{ color: combat.enemy.color }}>
                  {combat.enemy.name}
                </h3>
                <span className="text-xs text-jjk-gray">{combat.enemy.type.replace(/_/g, ' ').toUpperCase()}</span>
              </div>
              <div className="text-4xl">{getEnemyEmoji(combat.enemy.type)}</div>
            </div>
            <ProgressBar value={combat.enemyHp} max={combat.enemyMaxHp} color={combat.enemy.color} label="HP" />
          </div>

          {/* Player */}
          <div className="bg-jjk-panel border border-jjk-border rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-jjk-red/20 border border-jjk-red flex items-center justify-center font-bold text-jjk-red">
                {player.name.charAt(0)}
              </div>
              <span className="font-semibold text-jjk-white">{player.name}</span>
              {activeAnimal && (
                <span className="text-sm bg-jjk-border/50 px-2 py-0.5 rounded-full text-jjk-white">
                  {activeAnimal.emoji} {activeAnimal.name}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <ProgressBar value={player.stats.hp} max={player.stats.maxHp} color="#c0392b" label="HP" />
              <ProgressBar value={player.stats.cursedEnergy} max={player.stats.maxCursedEnergy} color="#6a0dad" label="CE" />
            </div>
          </div>

          {/* Combat Log */}
          <div ref={logRef} className="flex-1 bg-jjk-dark border border-jjk-border rounded-xl p-4 overflow-y-auto max-h-48 space-y-1">
            {combat.log.map((entry, i) => (
              <div
                key={i}
                className={`text-sm ${
                  entry.isBlackFlash ? 'text-jjk-gold font-bold' :
                  entry.actor === 'enemy' ? 'text-jjk-red' :
                  entry.actor === 'animal' ? 'text-green-400' :
                  entry.actor === 'system' ? 'text-jjk-gray italic' :
                  'text-jjk-white'
                }`}
              >
                {entry.isBlackFlash && '⚡ '}
                {entry.text}
              </div>
            ))}
          </div>
        </div>

        {/* Action panel */}
        <div className="w-full md:w-64 flex flex-col gap-3">

          {isOver ? (
            <div className="bg-jjk-panel border border-jjk-border rounded-xl p-6 text-center">
              {combat.phase === 'victory' && (
                <>
                  <div className="text-4xl mb-2">🏆</div>
                  <h3 className="text-xl font-title text-jjk-gold mb-2">Victory!</h3>
                  <p className="text-jjk-gray text-sm mb-4">+{combat.enemy.experienceReward} EXP</p>
                  <button onClick={() => handleEndCombat('victory')} className="w-full py-3 bg-jjk-red text-white rounded-lg font-semibold hover:bg-jjk-red-light">
                    Continue →
                  </button>
                </>
              )}
              {combat.phase === 'defeat' && (
                <>
                  <div className="text-4xl mb-2">💀</div>
                  <h3 className="text-xl font-title text-jjk-red mb-2">Defeated</h3>
                  <p className="text-jjk-gray text-sm mb-4">You were overwhelmed. HP restored to 30%.</p>
                  <button onClick={() => handleEndCombat('defeat')} className="w-full py-3 bg-jjk-panel border border-jjk-border text-jjk-white rounded-lg hover:border-jjk-gray">
                    Return to Map
                  </button>
                </>
              )}
              {combat.phase === 'fled' && (
                <>
                  <div className="text-4xl mb-2">🏃</div>
                  <h3 className="text-xl font-title text-jjk-white mb-2">Escaped!</h3>
                  <button onClick={() => handleEndCombat('fled')} className="w-full py-3 bg-jjk-panel border border-jjk-border text-jjk-white rounded-lg">
                    Return to Map
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="text-xs text-jjk-gray text-center">
                {isPlayerTurn ? '— Your Turn —' : '⏳ Enemy is acting...'}
              </div>

              {/* Basic attack */}
              <button
                disabled={!isPlayerTurn}
                onClick={() => dispatch({ type: 'PLAYER_COMBAT_ACTION', payload: { type: 'basic_attack' } })}
                className="py-3 px-4 bg-jjk-panel border border-jjk-border rounded-xl text-left hover:border-jjk-red hover:bg-jjk-red/10 disabled:opacity-40 transition-all"
              >
                <div className="font-semibold text-jjk-white">{weapon?.emoji ?? '⚔️'} Basic Attack</div>
                <div className="text-xs text-jjk-gray">Cost: 5 CE</div>
              </button>

              {/* Black Flash */}
              <button
                disabled={!isPlayerTurn || player.stats.cursedEnergy < 20}
                onClick={() => dispatch({ type: 'PLAYER_COMBAT_ACTION', payload: { type: 'black_flash_attempt' } })}
                className="py-3 px-4 bg-jjk-panel border border-amber-800/50 rounded-xl text-left hover:border-jjk-gold hover:bg-jjk-gold/5 disabled:opacity-40 transition-all"
              >
                <div className="font-semibold text-jjk-gold">⚡ Black Flash</div>
                <div className="text-xs text-jjk-gray">25% chance, 4x dmg</div>
              </button>

              {/* Techniques */}
              {player.techniqueIds.map(tid => {
                const tech = techniqueById(tid);
                if (!tech) return null;
                const onCooldown = (combat.techniqueCooldowns[tid] ?? 0) > 0;
                const noCE = player.stats.cursedEnergy < tech.ceCost;
                return (
                  <button
                    key={tid}
                    disabled={!isPlayerTurn || onCooldown || noCE}
                    onClick={() => dispatch({ type: 'PLAYER_COMBAT_ACTION', payload: { type: 'cursed_technique', techniqueId: tid } })}
                    className="py-3 px-4 bg-jjk-panel border border-jjk-purple/40 rounded-xl text-left hover:border-jjk-purple hover:bg-jjk-purple/10 disabled:opacity-40 transition-all"
                  >
                    <div className="font-semibold text-jjk-white">{tech.emoji} {tech.name}</div>
                    <div className="text-xs text-jjk-gray">DMG: {tech.basePower} · CE: {tech.ceCost}{onCooldown ? ` · CD: ${combat.techniqueCooldowns[tid]}` : ''}</div>
                  </button>
                );
              })}

              {/* Animal */}
              {activeAnimal && (
                <button
                  disabled={!isPlayerTurn || !canAnimal}
                  onClick={() => dispatch({ type: 'PLAYER_COMBAT_ACTION', payload: { type: 'call_animal' } })}
                  className="py-3 px-4 bg-jjk-panel border border-green-800/40 rounded-xl text-left hover:border-green-500 hover:bg-green-900/10 disabled:opacity-40 transition-all"
                >
                  <div className="font-semibold text-jjk-white">{activeAnimal.emoji} {activeAnimal.name}</div>
                  <div className="text-xs text-jjk-gray capitalize">{activeAnimal.ability}{!canAnimal ? ` · CD: ${combat.animalCooldown}` : ''}</div>
                </button>
              )}

              {/* Use items */}
              {state.inventory.items.filter(i => i.type === 'consumable').map(item => (
                <button
                  key={item.id}
                  disabled={!isPlayerTurn}
                  onClick={() => dispatch({ type: 'PLAYER_COMBAT_ACTION', payload: { type: 'use_item', itemId: item.id } })}
                  className="py-2 px-4 bg-jjk-panel border border-jjk-border/50 rounded-xl text-left hover:border-jjk-gray transition-all disabled:opacity-40"
                >
                  <div className="text-sm text-jjk-white">{item.emoji} {item.name} ×{item.quantity}</div>
                </button>
              ))}

              {/* Flee */}
              <button
                disabled={!isPlayerTurn}
                onClick={() => dispatch({ type: 'PLAYER_COMBAT_ACTION', payload: { type: 'flee' } })}
                className="py-2 px-4 text-jjk-gray border border-jjk-border/40 rounded-xl hover:border-jjk-gray transition-all disabled:opacity-40 text-sm"
              >
                🏃 Flee (40% chance)
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function getEnemyEmoji(type: string): string {
  switch (type) {
    case 'cursed_spirit': return '👻';
    case 'special_grade_curse': return '💀';
    case 'sorcerer': return '🧙';
    case 'curse_user': return '⚫';
    default: return '👾';
  }
}
