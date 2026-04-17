import { useGame } from '../store/GameContext';

export function TitleScreen() {
  const { dispatch } = useGame();

  return (
    <div className="min-h-screen bg-jjk-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-jjk-purple/10 via-transparent to-transparent animate-pulse" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/50 via-transparent to-black/80" />
        {/* Decorative cursed marks */}
        <div className="absolute top-10 left-10 text-8xl opacity-5 font-title select-none">呪</div>
        <div className="absolute bottom-20 right-10 text-8xl opacity-5 font-title select-none">術</div>
        <div className="absolute top-1/2 left-5 text-6xl opacity-3 font-title select-none rotate-12">廻</div>
        <div className="absolute bottom-10 left-1/4 text-6xl opacity-3 font-title select-none -rotate-12">戦</div>
      </div>

      <div className="relative z-10 text-center space-y-8">
        {/* Logo area */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-jjk-red" />
            <span className="text-jjk-red text-sm font-title tracking-widest">呪術廻戦</span>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-jjk-red" />
          </div>
          <h1 className="text-6xl md:text-7xl font-title text-jjk-white leading-tight">
            JUJUTSU<br />
            <span className="text-jjk-red">KAISEN</span>
          </h1>
          <p className="text-jjk-gray text-lg font-title tracking-widest">YOUR STORY</p>
        </div>

        {/* Subtitle */}
        <p className="text-jjk-gray/80 max-w-md text-center">
          Create your own sorcerer. Forge bonds, fight curses, and carve your legend in the world of jujutsu.
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-4 items-center">
          <button
            onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'character_creation' })}
            className="px-12 py-4 bg-jjk-red text-white font-title text-xl rounded-lg hover:bg-jjk-red-light transition-all duration-200 shadow-lg hover:shadow-jjk-red/30 hover:shadow-xl"
          >
            ⚔️ NEW GAME
          </button>
          <button
            onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'load_game' })}
            className="px-12 py-4 bg-jjk-panel border border-jjk-border text-jjk-white font-title text-xl rounded-lg hover:border-jjk-gray transition-all duration-200"
          >
            📜 LOAD GAME
          </button>
        </div>

        {/* Character teaser */}
        <div className="flex gap-4 justify-center mt-8 opacity-60">
          {['Yuji 🥊', 'Megumi 🐺', 'Nobara 🔨', 'Gojo ♾️', 'Maki ⚔️'].map(name => (
            <span key={name} className="text-xs text-jjk-gray border border-jjk-border/50 rounded px-2 py-1 bg-jjk-panel/50">
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Version */}
      <div className="absolute bottom-4 text-xs text-jjk-gray/40">
        Jujutsu Kaisen: Your Story v1.0
      </div>
    </div>
  );
}
