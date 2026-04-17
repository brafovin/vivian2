import type { NPCEmotion } from '../../types';
import { npcById } from '../../data/characters';

interface NPCPortraitProps {
  npcId: string;
  emotion?: NPCEmotion;
  side?: 'left' | 'right';
}

const emotionEmoji: Record<NPCEmotion, string> = {
  neutral: '😐',
  happy: '😊',
  angry: '😠',
  sad: '😔',
  serious: '😤',
  smiling: '😄',
  surprised: '😲',
  blushing: '😊',
};

export function NPCPortrait({ npcId, emotion = 'neutral', side = 'left' }: NPCPortraitProps) {
  const npc = npcById(npcId);
  if (!npcId || npcId === 'narrator' || npcId === 'player') return null;
  if (!npc) return null;

  const initial = npc.name.charAt(0).toUpperCase();

  return (
    <div className={`flex flex-col items-center gap-2 ${side === 'right' ? 'order-last' : ''}`}>
      <div
        className="w-24 h-32 rounded-lg flex flex-col items-center justify-center text-4xl border-2 relative overflow-hidden"
        style={{
          backgroundColor: npc.color + '33',
          borderColor: npc.color,
          boxShadow: `0 0 20px ${npc.color}44`,
        }}
      >
        <div className="text-5xl">{emotionEmoji[emotion]}</div>
        <div className="text-2xl font-bold mt-1" style={{ color: npc.color }}>{initial}</div>
      </div>
      <div className="text-center">
        <div className="text-sm font-semibold text-jjk-white">{npc.name}</div>
        <div className="text-xs text-jjk-gray">{npc.title}</div>
      </div>
    </div>
  );
}
