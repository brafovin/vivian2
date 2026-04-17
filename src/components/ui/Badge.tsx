import { gradeColor } from '../../utils/progression';
import type { SorcererGrade } from '../../types';

interface BadgeProps {
  grade: SorcererGrade;
  small?: boolean;
}

export function GradeBadge({ grade, small = false }: BadgeProps) {
  const color = gradeColor(grade);
  return (
    <span
      className={`inline-block rounded font-title font-bold border ${small ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'}`}
      style={{ color, borderColor: color, backgroundColor: color + '22' }}
    >
      {grade}
    </span>
  );
}
