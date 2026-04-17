import { useState } from 'react';
import { useGame } from '../../store/GameContext';
import { weaponById } from '../../data/weapons';
import { techniqueById } from '../../data/cursedTechniques';
import { PlayerAvatar } from '../../components/character/PlayerAvatar';

export function StepName() {
  const { state, dispatch } = useGame();
  const cc = state.characterCreation;
  const [nameInput, setNameInput] = useState(cc.name);

  const weapon = weaponById(cc.weaponId);
  const technique = techniqueById(cc.techniqueId);

  const handleFinalize = () => {
    if (!nameInput.trim()) return;
    dispatch({ type: 'UPDATE_CREATION_NAME', payload: nameInput.trim() });
    setTimeout(() => dispatch({ type: 'FINALIZE_CHARACTER' }), 50);
  };

  const fullAppearance = {
    gender: cc.gender,
    hairStyle: cc.appearance.hairStyle ?? 'short',
    hairColor: cc.appearance.hairColor ?? 'black',
    eyeColor: cc.appearance.eyeColor ?? 'brown',
    skinTone: cc.appearance.skinTone ?? 'medium',
    height: cc.appearance.height ?? 'average',
    style: cc.appearance.style ?? 'uniform',
  };

  return (
    <div className="space-y-6 screen-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-title text-jjk-white mb-2">Name Your Sorcerer</h2>
        <p className="text-jjk-gray">The name the world will come to fear — or respect.</p>
      </div>

      <div className="flex gap-8">
        {/* Character preview */}
        <div className="flex flex-col items-center gap-3">
          <PlayerAvatar appearance={fullAppearance} name={nameInput || '???'} size="lg" />
          <div className="text-sm text-jjk-gray text-center">
            <div className="capitalize">{cc.gender}</div>
            <div>{cc.appearance.height} height</div>
          </div>
        </div>

        {/* Summary */}
        <div className="flex-1 space-y-3">
          <div className="bg-jjk-panel border border-jjk-border rounded-lg p-3">
            <div className="text-xs text-jjk-gray mb-1">Appearance</div>
            <div className="text-sm text-jjk-white capitalize">
              {cc.appearance.hairStyle} {cc.appearance.hairColor} hair • {cc.appearance.eyeColor} eyes • {cc.appearance.skinTone} skin
            </div>
          </div>
          {weapon && (
            <div className="bg-jjk-panel border border-jjk-border rounded-lg p-3">
              <div className="text-xs text-jjk-gray mb-1">Weapon</div>
              <div className="text-sm text-jjk-white">{weapon.emoji} {weapon.name}</div>
            </div>
          )}
          {technique && (
            <div className="bg-jjk-panel border border-jjk-purple/50 rounded-lg p-3">
              <div className="text-xs text-jjk-gray mb-1">Cursed Technique</div>
              <div className="text-sm text-jjk-white">{technique.emoji} {technique.name}</div>
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm text-jjk-gray mb-2">Sorcerer Name</label>
        <input
          type="text"
          value={nameInput}
          onChange={e => setNameInput(e.target.value)}
          placeholder="Enter your name..."
          maxLength={20}
          className="w-full bg-jjk-panel border border-jjk-border rounded-lg px-4 py-3 text-jjk-white placeholder-jjk-gray focus:outline-none focus:border-jjk-red transition-colors"
        />
      </div>

      <div className="flex justify-between">
        <button onClick={() => dispatch({ type: 'SET_CREATION_STEP', payload: 4 })} className="px-6 py-2 text-jjk-gray hover:text-jjk-white transition-colors">← Back</button>
        <button
          onClick={handleFinalize}
          disabled={!nameInput.trim()}
          className="px-8 py-3 bg-jjk-red text-white rounded-lg font-bold text-lg disabled:opacity-40 hover:bg-jjk-red-light transition-colors"
        >
          Begin Your Story →
        </button>
      </div>
    </div>
  );
}
