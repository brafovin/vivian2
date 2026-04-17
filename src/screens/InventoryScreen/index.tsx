import { useGame } from '../../store/GameContext';
import { weapons } from '../../data/weapons';
import { weaponById } from '../../data/weapons';
import { techniqueById } from '../../data/cursedTechniques';
import { GradeBadge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';

export function InventoryScreen() {
  const { state, dispatch } = useGame();
  const player = state.player;
  if (!player) return null;

  const equippedWeapon = weaponById(player.weaponId);

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col">
      <div className="bg-jjk-dark border-b border-jjk-border px-6 py-4 flex items-center justify-between">
        <h2 className="text-2xl font-title text-jjk-white">🎒 Status & Inventar</h2>
        <button
          onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'world_map' })}
          className="text-jjk-gray hover:text-jjk-white transition-colors text-sm"
        >
          ← Zurück zur Karte
        </button>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Character Stats */}
          <div className="bg-jjk-panel border border-jjk-border rounded-xl p-5">
            <h3 className="font-title text-jjk-white text-lg mb-4">Zauberer-Status</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-jjk-red/20 border-2 border-jjk-red flex items-center justify-center text-2xl font-bold text-jjk-red">
                {player.name.charAt(0)}
              </div>
              <div>
                <div className="text-jjk-white font-semibold text-lg">{player.name}</div>
                <GradeBadge grade={player.progression.grade} small />
                <div className="text-xs text-jjk-gray mt-1">Level {player.progression.level}</div>
              </div>
            </div>

            <div className="space-y-3">
              <ProgressBar value={player.stats.hp} max={player.stats.maxHp} color="#c0392b" label="LP" />
              <ProgressBar value={player.stats.cursedEnergy} max={player.stats.maxCursedEnergy} color="#6a0dad" label="Fluchenergie" />
              <ProgressBar value={player.progression.experience} max={player.progression.experienceToNext} color="#f0c040" label="EP" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                { label: 'STR', value: player.stats.strength, color: '#e74c3c' },
                { label: 'SPD', value: player.stats.speed, color: '#3498db' },
                { label: 'TECH', value: player.stats.technique, color: '#9b59b6' },
                { label: 'PER', value: player.stats.perception, color: '#27ae60' },
                { label: 'END', value: player.stats.endurance, color: '#f0c040' },
              ].map(stat => (
                <div key={stat.label} className="bg-jjk-dark border border-jjk-border rounded-lg p-2">
                  <div className="text-xs text-jjk-gray">{stat.label}</div>
                  <div className="font-bold text-lg" style={{ color: stat.color }}>{stat.value}</div>
                </div>
              ))}
              {player.progression.statPoints > 0 && (
                <div className="bg-jjk-gold/10 border border-jjk-gold/40 rounded-lg p-2">
                  <div className="text-xs text-jjk-gold">FREI</div>
                  <div className="font-bold text-jjk-gold text-lg">+{player.progression.statPoints}</div>
                </div>
              )}
            </div>
          </div>

          {/* Weapon & Techniques */}
          <div className="space-y-4">
            <div className="bg-jjk-panel border border-jjk-border rounded-xl p-5">
              <h3 className="font-title text-jjk-white text-lg mb-3">Ausgerüstete Waffe</h3>
              {equippedWeapon && (
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{equippedWeapon.emoji}</span>
                  <div>
                    <div className="font-semibold text-jjk-white">{equippedWeapon.name}</div>
                    <div className="text-xs text-jjk-gray">{equippedWeapon.description}</div>
                  </div>
                </div>
              )}
              <div className="text-sm text-jjk-gray mb-3">Waffe wechseln:</div>
              <div className="grid grid-cols-4 gap-2">
                {weapons.map(w => (
                  <button
                    key={w.id}
                    onClick={() => dispatch({ type: 'EQUIP_WEAPON', payload: w.id })}
                    className={`p-2 rounded-lg border text-center text-lg transition-all ${
                      player.weaponId === w.id
                        ? 'border-jjk-red bg-jjk-red/20'
                        : 'border-jjk-border hover:border-jjk-gray bg-jjk-dark'
                    }`}
                    title={w.name}
                  >
                    {w.emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-jjk-panel border border-jjk-purple/30 rounded-xl p-5">
              <h3 className="font-title text-jjk-white text-lg mb-3">Fluchtechniken</h3>
              <div className="space-y-2">
                {player.techniqueIds.map(tid => {
                  const tech = techniqueById(tid);
                  if (!tech) return null;
                  return (
                    <div
                      key={tid}
                      className={`p-3 rounded-lg border flex items-center justify-between ${
                        player.activeTechniqueId === tid
                          ? 'border-jjk-purple bg-jjk-purple/10'
                          : 'border-jjk-border bg-jjk-dark'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{tech.emoji}</span>
                        <div>
                          <div className="text-sm font-semibold text-jjk-white">{tech.name}</div>
                          <div className="text-xs text-jjk-gray">SCH: {tech.basePower} · FE: {tech.ceCost}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-jjk-panel border border-jjk-border rounded-xl p-5 md:col-span-2">
            <h3 className="font-title text-jjk-white text-lg mb-3">Gegenstände</h3>
            {state.inventory.items.length === 0 ? (
              <p className="text-jjk-gray text-sm">Keine Gegenstände. Besiege Feinde und erkunde die Welt, um Gegenstände zu finden.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {state.inventory.items.map(item => (
                  <div key={item.id} className="bg-jjk-dark border border-jjk-border rounded-lg p-3">
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <div className="text-sm font-semibold text-jjk-white">{item.name}</div>
                    <div className="text-xs text-jjk-gray">×{item.quantity}</div>
                    <div className="text-xs text-jjk-gray mt-1">{item.description}</div>
                    {item.type === 'consumable' && (
                      <button
                        onClick={() => dispatch({ type: 'USE_ITEM', payload: item.id })}
                        className="mt-2 text-xs px-2 py-1 border border-jjk-border rounded hover:border-jjk-red text-jjk-gray hover:text-jjk-white transition-colors w-full"
                      >
                        Benutzen
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
