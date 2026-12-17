import type { IconType } from 'react-icons';
import { useInView } from '../hooks/useInView';
import { SkillBar } from './SkillBar';

interface Skill {
  name: string;
  level: 'applied' | 'fundamentals' | 'learning';
  icon?: IconType;
  mark?: string;
}

interface SkillCardProps {
  name: string;
  level: Skill['level'];
  icon?: IconType;
  mark?: string;
  accent: 'cyan' | 'amber';
  delayMs?: number;
}

export function SkillCard({ name, level, icon: Icon, mark, accent, delayMs = 0 }: SkillCardProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const accentColor = accent === 'cyan' ? 'var(--cyan)' : 'var(--amber)';

  return (
    <div
      ref={ref}
      className="skill-card"
      style={{
        background: 'var(--surface)',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(12px)',
        transition: `opacity 0.45s ease ${delayMs}ms, transform 0.45s ease ${delayMs}ms`,
      }}
    >
      <div className="skill-card__mark" style={{ color: accentColor }} aria-hidden="true">
        {Icon ? <Icon size={32} /> : <span>{mark}</span>}
      </div>
      <div className="skill-card__content">
        <h3 className="text-base font-medium" style={{ color: 'var(--text)' }}>
          {name}
        </h3>
        <SkillBar level={level} animate={inView} />
      </div>
    </div>
  );
}
