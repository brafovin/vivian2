interface CreationProgressProps {
  step: number;
  totalSteps: number;
}

const STEP_LABELS = ['Gender', 'Appearance', 'Weapon', 'Technique', 'Name'];

export function CreationProgress({ step, totalSteps }: CreationProgressProps) {
  return (
    <div className="flex items-center justify-center gap-1 mb-8">
      {STEP_LABELS.map((label, i) => {
        const num = i + 1;
        const isActive = num === step;
        const isDone = num < step;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                  isActive
                    ? 'bg-jjk-red border-jjk-red text-white'
                    : isDone
                    ? 'bg-jjk-red/30 border-jjk-red text-jjk-red'
                    : 'bg-jjk-panel border-jjk-border text-jjk-gray'
                }`}
              >
                {isDone ? '✓' : num}
              </div>
              <span className={`text-xs ${isActive ? 'text-jjk-white' : 'text-jjk-gray'}`}>{label}</span>
            </div>
            {i < totalSteps - 1 && (
              <div className={`w-8 h-0.5 mb-5 mx-1 ${num < step ? 'bg-jjk-red' : 'bg-jjk-border'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
