export type RelationshipTier =
  | 'stranger'
  | 'acquaintance'
  | 'friend'
  | 'close_friend'
  | 'best_friend'
  | 'rival'
  | 'enemy'
  | 'crush'
  | 'partner';

export interface NPCRelationship {
  npcId: string;
  score: number;
  tier: RelationshipTier;
  isRival: boolean;
  isEnemy: boolean;
  isRomanceActive: boolean;
  memorableEvents: string[];
  giftHistory: string[];
  unlockedDialogues: string[];
}

export type RelationshipState = Record<string, NPCRelationship>;

export function scoreTier(score: number, isRival: boolean, isEnemy: boolean, isRomanceActive: boolean, isPartner: boolean): RelationshipTier {
  if (isPartner) return 'partner';
  if (isRomanceActive && score >= 60) return 'crush';
  if (isEnemy) return 'enemy';
  if (isRival) return 'rival';
  if (score >= 85) return 'best_friend';
  if (score >= 70) return 'best_friend';
  if (score >= 50) return 'close_friend';
  if (score >= 25) return 'friend';
  if (score >= 10) return 'acquaintance';
  return 'stranger';
}
