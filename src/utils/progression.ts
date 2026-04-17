import type { Progression, SorcererGrade, Stats } from '../types';

const EXP_TABLE = [0, 100, 250, 500, 900, 1400, 2100, 3000, 4200, 5800, 8000];

export function expToNextLevel(level: number): number {
  return EXP_TABLE[Math.min(level, EXP_TABLE.length - 1)] || level * 1000;
}

export function checkLevelUp(progression: Progression): Progression {
  let updated = { ...progression };
  while (updated.experience >= updated.experienceToNext && updated.level < 50) {
    updated.experience -= updated.experienceToNext;
    updated.level += 1;
    updated.statPoints += 3;
    updated.experienceToNext = expToNextLevel(updated.level);
    updated.grade = levelToGrade(updated.level);
  }
  return updated;
}

export function levelToGrade(level: number): SorcererGrade {
  if (level >= 30) return 'Special Grade';
  if (level >= 20) return 'Grade 1';
  if (level >= 15) return 'Semi-Grade 1';
  if (level >= 10) return 'Grade 2';
  if (level >= 6) return 'Grade 3';
  if (level >= 2) return 'Grade 4';
  return 'Ungraded';
}

export function gradeColor(grade: SorcererGrade): string {
  switch (grade) {
    case 'Special Grade': return '#9b59b6';
    case 'Grade 1': return '#e74c3c';
    case 'Semi-Grade 1': return '#e67e22';
    case 'Grade 2': return '#f0c040';
    case 'Grade 3': return '#27ae60';
    case 'Grade 4': return '#3498db';
    default: return '#888888';
  }
}

export function statGrowthOnLevelUp(stats: Stats): Partial<Stats> {
  return {
    maxHp: stats.maxHp + 15,
    hp: stats.maxHp + 15,
    maxCursedEnergy: stats.maxCursedEnergy + 10,
    cursedEnergy: stats.maxCursedEnergy + 10,
  };
}

export function gradeFlags(grade: SorcererGrade): Record<string, boolean> {
  return {
    grade_4: ['Grade 4', 'Grade 3', 'Grade 2', 'Semi-Grade 1', 'Grade 1', 'Special Grade'].includes(grade),
    grade_3: ['Grade 3', 'Grade 2', 'Semi-Grade 1', 'Grade 1', 'Special Grade'].includes(grade),
    grade_2: ['Grade 2', 'Semi-Grade 1', 'Grade 1', 'Special Grade'].includes(grade),
    grade_1: ['Grade 1', 'Special Grade'].includes(grade),
    special_grade: grade === 'Special Grade',
  };
}
