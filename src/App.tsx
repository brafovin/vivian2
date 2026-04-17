import { GameProvider, useGame } from './store/GameContext';
import { TransitionWrapper } from './components/layout/TransitionWrapper';
import { TitleScreen } from './screens/TitleScreen';
import { CharacterCreation } from './screens/CharacterCreation';
import { WorldMapScreen } from './screens/WorldMapScreen';
import { DialogueScreen } from './screens/DialogueScreen';
import { CombatScreen } from './screens/CombatScreen';
import { RelationshipScreen } from './screens/RelationshipScreen';
import { AnimalScreen } from './screens/AnimalScreen';
import { InventoryScreen } from './screens/InventoryScreen';
import { LoadScreen } from './screens/LoadScreen';

function GameRouter() {
  const { state } = useGame();

  return (
    <TransitionWrapper screenKey={state.screen}>
      {state.screen === 'title' && <TitleScreen />}
      {state.screen === 'character_creation' && <CharacterCreation />}
      {state.screen === 'world_map' && <WorldMapScreen />}
      {state.screen === 'dialogue' && <DialogueScreen />}
      {state.screen === 'combat' && <CombatScreen />}
      {state.screen === 'relationship_hub' && <RelationshipScreen />}
      {state.screen === 'animal_hub' && <AnimalScreen />}
      {state.screen === 'inventory' && <InventoryScreen />}
      {state.screen === 'load_game' && <LoadScreen />}
    </TransitionWrapper>
  );
}

function App() {
  return (
    <GameProvider>
      <GameRouter />
    </GameProvider>
  );
}

export default App;
