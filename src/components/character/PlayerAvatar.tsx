import type { Appearance } from '../../types';

interface PlayerAvatarProps {
  appearance: Appearance;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const hairColorMap: Record<string, string> = {
  black: '#1a1a1a', brown: '#5c3317', pink: '#ff69b4',
  white: '#f5f5f5', red: '#cc0000', blonde: '#f0c040', blue: '#1a6cf0',
};

const skinToneMap: Record<string, string> = {
  fair: '#ffd5b8', light: '#f5c5a3', medium: '#d4956a',
  tan: '#c07850', dark: '#8b5e3c', deep: '#5c3620',
};

export function PlayerAvatar({ appearance, name, size = 'md' }: PlayerAvatarProps) {
  const sizeClass = size === 'sm' ? 'w-12 h-16' : size === 'lg' ? 'w-24 h-32' : 'w-16 h-20';
  const hair = hairColorMap[appearance.hairColor] ?? '#1a1a1a';
  const skin = skinToneMap[appearance.skinTone] ?? '#d4956a';

  return (
    <div className={`${sizeClass} relative flex flex-col items-center justify-center rounded-lg border border-jjk-border bg-jjk-panel overflow-hidden`}>
      {/* Hair */}
      <div className="w-full h-1/4 rounded-t-lg" style={{ backgroundColor: hair }} />
      {/* Face */}
      <div className="w-3/4 h-1/3 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: skin }}>
        <span>👁️👁️</span>
      </div>
      {/* Body */}
      <div className="w-full h-2/5 bg-jjk-border flex items-center justify-center">
        <span className="text-xs text-jjk-gray truncate px-1">{name.slice(0, 6)}</span>
      </div>
    </div>
  );
}
