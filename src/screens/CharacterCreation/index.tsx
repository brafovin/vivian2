import { useGame } from '../../store/GameContext';
import { CreationProgress } from './CreationProgress';
import { StepGender } from './StepGender';
import { StepAppearance } from './StepAppearance';
import { StepWeapon } from './StepWeapon';
import { StepTechnique } from './StepTechnique';
import { StepName } from './StepName';

export function CharacterCreation() {
  const { state } = useGame();
  const step = state.characterCreation.step;

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col items-center justify-center p-6">
      {/* Background cursed energy effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-jjk-purple/5 via-transparent to-jjk-red/5" />
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-title text-jjk-white mb-1">Create Your Sorcerer</h1>
          <p className="text-jjk-gray text-sm">Your journey into the world of cursed spirits begins here</p>
        </div>

        <CreationProgress step={step} totalSteps={5} />

        {/* Step content */}
        <div className="bg-jjk-dark border border-jjk-border rounded-2xl p-8 shadow-2xl">
          {step === 1 && <StepGender />}
          {step === 2 && <StepAppearance />}
          {step === 3 && <StepWeapon />}
          {step === 4 && <StepTechnique />}
          {step === 5 && <StepName />}
        </div>
      </div>
    </div>
  );
}
