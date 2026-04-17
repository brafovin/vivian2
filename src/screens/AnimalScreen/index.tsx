import { useState } from 'react';
import { useGame } from '../../store/GameContext';
import { animalTemplates } from '../../data/animals';

export function AnimalScreen() {
  const { state, dispatch } = useGame();
  const [namingSpecies, setNamingSpecies] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');

  const adoptAnimal = (species: import('../../types').AnimalSpecies) => {
    const template = animalTemplates.find(t => t.species === species);
    if (!template) return;
    const name = nameInput.trim() || template.defaultName;
    dispatch({ type: 'ADOPT_ANIMAL', payload: { species, name } });
    setNamingSpecies(null);
    setNameInput('');
  };

  const alreadyOwns = (species: string) =>
    state.animals.some(a => a.species === species);

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col">
      <div className="bg-jjk-dark border-b border-jjk-border px-6 py-4 flex items-center justify-between">
        <h2 className="text-2xl font-title text-jjk-white">🐾 Animal Companions</h2>
        <button
          onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'world_map' })}
          className="text-jjk-gray hover:text-jjk-white transition-colors text-sm"
        >
          ← Back to Map
        </button>
      </div>

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* My Animals */}
          {state.animals.length > 0 && (
            <div>
              <h3 className="text-lg font-title text-jjk-white mb-4">Your Companions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.animals.map(animal => (
                  <div key={animal.id} className="bg-jjk-panel border border-jjk-border rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-4xl">{animal.emoji}</span>
                      <div>
                        <div className="font-semibold text-jjk-white text-lg">{animal.name}</div>
                        <div className="text-xs text-jjk-gray capitalize">{animal.species.replace(/_/g, ' ')}</div>
                      </div>
                      {state.player?.activeAnimalId === animal.id && (
                        <span className="ml-auto text-xs bg-jjk-red/20 text-jjk-red px-2 py-0.5 rounded-full border border-jjk-red/40">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 items-center text-sm text-jjk-gray mb-2">
                      <span>Bond Level: {animal.bondLevel}/5</span>
                      <span>•</span>
                      <span className="capitalize text-jjk-white">{animal.ability}</span>
                    </div>
                    <p className="text-xs text-jjk-gray italic mb-3">{animal.flavorText}</p>
                    {state.player?.activeAnimalId !== animal.id && (
                      <button
                        onClick={() => {
                          if (state.player) {
                            dispatch({ type: 'SET_FLAG', payload: { key: '_setActive', value: animal.id } });
                          }
                        }}
                        className="text-xs px-3 py-1.5 bg-jjk-panel border border-jjk-border rounded hover:border-jjk-red text-jjk-gray hover:text-jjk-white transition-colors"
                      >
                        Set Active
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available to adopt */}
          <div>
            <h3 className="text-lg font-title text-jjk-white mb-2">Available Companions</h3>
            <p className="text-sm text-jjk-gray mb-4">Visit the Forest Outskirts to find and adopt animal companions.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {animalTemplates.map(template => {
                const owned = alreadyOwns(template.species);
                return (
                  <div
                    key={template.species}
                    className={`bg-jjk-panel border rounded-xl p-4 transition-all ${
                      owned ? 'border-green-800/50 opacity-70' : 'border-jjk-border hover:border-jjk-gray'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl">{template.emoji}</span>
                      <div>
                        <div className="font-semibold text-jjk-white capitalize">
                          {template.species.replace(/_/g, ' ')}
                        </div>
                        <div className="text-xs text-jjk-gray capitalize">{template.ability}</div>
                      </div>
                      {owned && <span className="ml-auto text-green-400 text-sm">✓ Owned</span>}
                    </div>
                    <p className="text-xs text-jjk-gray mb-3">{template.description}</p>
                    {!owned && (
                      namingSpecies === template.species ? (
                        <div className="flex gap-2">
                          <input
                            value={nameInput}
                            onChange={e => setNameInput(e.target.value)}
                            placeholder={template.defaultName}
                            className="flex-1 text-xs bg-jjk-dark border border-jjk-border rounded px-2 py-1 text-jjk-white placeholder-jjk-gray focus:outline-none focus:border-jjk-red"
                          />
                          <button
                            onClick={() => adoptAnimal(template.species)}
                            className="text-xs px-3 py-1 bg-jjk-red text-white rounded hover:bg-jjk-red-light"
                          >
                            Adopt
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setNamingSpecies(template.species)}
                          className="text-xs px-3 py-1.5 border border-jjk-border rounded hover:border-jjk-red text-jjk-gray hover:text-jjk-white transition-colors"
                        >
                          + Adopt
                        </button>
                      )
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
