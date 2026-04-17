import { useEffect, useState, useCallback } from 'react';
import { useGame } from '../../store/GameContext';
import { selectCurrentLine, selectShouldShowChoices, selectAvailableChoices, selectCurrentScene } from '../../store/selectors';
import { NPCPortrait } from '../../components/character/NPCPortrait';
import { npcById } from '../../data/characters';
import type { NPCEmotion } from '../../types';

const SPEED_MAP = { slow: 60, normal: 35, fast: 15, instant: 0 };

export function DialogueScreen() {
  const { state, dispatch } = useGame();
  const currentLine = selectCurrentLine(state);
  const showChoices = selectShouldShowChoices(state);
  const choices = selectAvailableChoices(state);
  const scene = selectCurrentScene(state);

  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const speed = SPEED_MAP[state.settings.textSpeed];

  // Schreibmaschinen-Effekt
  useEffect(() => {
    if (!currentLine) { setDisplayedText(''); return; }
    if (speed === 0) {
      setDisplayedText(currentLine.text);
      setIsTyping(false);
      return;
    }
    setDisplayedText('');
    setIsTyping(true);
    let idx = 0;
    const text = currentLine.text;
    const timer = setInterval(() => {
      idx++;
      setDisplayedText(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [currentLine?.text, state.dialogueLineIndex, speed]);

  const advance = useCallback(() => {
    if (isTyping) {
      setDisplayedText(currentLine?.text ?? '');
      setIsTyping(false);
      return;
    }
    if (showChoices) return;
    dispatch({ type: 'ADVANCE_DIALOGUE_LINE' });
  }, [isTyping, showChoices, currentLine, dispatch]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [advance]);

  const bgGradients: Record<string, string> = {
    bg_tokyo_school: 'from-slate-900 via-slate-800 to-slate-900',
    bg_tokyo_courtyard: 'from-gray-900 via-stone-900 to-gray-900',
    bg_kyoto_school: 'from-amber-950 via-stone-900 to-amber-950',
    bg_shibuya: 'from-zinc-900 via-neutral-800 to-zinc-900',
    bg_forest: 'from-green-950 via-emerald-950 to-green-950',
    bg_prison: 'from-gray-950 via-slate-950 to-gray-950',
    bg_cursed_womb: 'from-purple-950 via-fuchsia-950 to-purple-950',
    bg_stronghold: 'from-amber-950 via-orange-950 to-amber-950',
  };

  const bgClass = bgGradients[scene?.backgroundKey ?? ''] ?? 'from-jjk-black via-jjk-dark to-jjk-black';

  // Sprecher für die aktuell angezeigte Zeile ermitteln
  const lastVisibleLine = currentLine ?? (scene ? scene.lines[scene.lines.length - 1] : null);
  const speakerId = lastVisibleLine?.speakerId ?? '';
  const npc = speakerId !== 'erzähler' && speakerId !== 'spieler' && speakerId !== 'narrator' && speakerId !== 'player' ? npcById(speakerId) : null;
  const speakerName = npc?.name ?? (
    (speakerId === 'erzähler' || speakerId === 'narrator') ? null : state.player?.name ?? 'Du'
  );

  const portraitLine = scene?.lines[Math.min(state.dialogueLineIndex, scene.lines.length - 1)];
  const leftNpcId = portraitLine?.portraitSide === 'left' ? speakerId : '';
  const rightNpcId = portraitLine?.portraitSide === 'right' ? speakerId : '';
  const emotion: NPCEmotion = lastVisibleLine?.emotion ?? 'neutral';

  // Fehler-Fallback: nur wenn weder Szene noch Antwortoptionen vorhanden
  if (!scene || (!currentLine && !showChoices)) {
    return (
      <div className="min-h-screen bg-jjk-black flex flex-col items-center justify-center gap-4">
        <p className="text-jjk-gray">Keine Szene geladen.</p>
        <button
          onClick={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'world_map' })}
          className="px-6 py-3 bg-jjk-red text-white rounded-lg hover:bg-jjk-red-light transition-colors"
        >
          Zur Weltkarte
        </button>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${bgClass} flex flex-col relative overflow-hidden cursor-pointer select-none`}
      onClick={advance}
    >
      {/* Statusleiste */}
      {state.player && (
        <div className="bg-black/60 border-b border-jjk-border/50 px-4 py-2 flex items-center justify-between text-xs text-jjk-gray">
          <span className="font-title">{state.player.name}</span>
          <div className="flex gap-4">
            <span>❤️ {state.player.stats.hp}/{state.player.stats.maxHp}</span>
            <span>🔮 {state.player.stats.cursedEnergy}/{state.player.stats.maxCursedEnergy}</span>
          </div>
          <button
            onClick={e => { e.stopPropagation(); dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'world_map' }); }}
            className="text-jjk-gray hover:text-jjk-white transition-colors px-2 py-1"
          >
            🗺️ Karte
          </button>
        </div>
      )}

      {/* Portraits */}
      <div className="flex-1 flex items-end justify-between px-12 pb-4 pointer-events-none">
        <div className="h-48 flex items-end">
          {leftNpcId && <NPCPortrait npcId={leftNpcId} emotion={emotion} side="left" />}
        </div>
        <div className="h-48 flex items-end">
          {rightNpcId && <NPCPortrait npcId={rightNpcId} emotion={emotion} side="right" />}
        </div>
      </div>

      {/* Dialogbox */}
      <div className="bg-black/85 border-t border-jjk-border/60 backdrop-blur-sm p-6 min-h-[200px]">
        {speakerName && (
          <div
            className="inline-block px-4 py-1 rounded-t border-b-2 font-title font-bold text-sm mb-3"
            style={{
              color: npc?.color ?? '#c0392b',
              borderColor: npc?.color ?? '#c0392b',
              backgroundColor: (npc?.color ?? '#c0392b') + '22',
            }}
          >
            {speakerName}
          </div>
        )}

        {!showChoices && currentLine && (
          <div className="text-jjk-white text-lg leading-relaxed min-h-[60px]">
            {displayedText}
            {isTyping && <span className="typewriter-cursor" />}
          </div>
        )}

        {/* Antwortoptionen */}
        {showChoices && (
          <div className="space-y-3 mt-2" onClick={e => e.stopPropagation()}>
            {choices.map(choice => (
              <button
                key={choice.id}
                onClick={() => dispatch({ type: 'MAKE_CHOICE', payload: choice.id })}
                className="w-full text-left px-5 py-3 bg-jjk-panel border border-jjk-border rounded-lg text-jjk-white hover:border-jjk-red hover:bg-jjk-red/10 transition-all slide-up"
              >
                ▷ {choice.text}
              </button>
            ))}
          </div>
        )}

        {/* Weiter-Hinweis */}
        {!isTyping && !showChoices && currentLine && (
          <div className="text-right text-xs text-jjk-gray/60 mt-3 animate-bounce">
            LEERTASTE / KLICK zum Weiterlesen ▼
          </div>
        )}
      </div>
    </div>
  );
}
