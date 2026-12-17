import { useLanguage } from '../i18n/LanguageContext';

export type SkillLevel = 'applied' | 'fundamentals' | 'learning';

interface SkillBarProps {
  level: SkillLevel;
  animate?: boolean;
}

export function SkillBar({ level, animate = true }: SkillBarProps) {
  const { t } = useLanguage();
  const label = t.skills[level];

  return (
    <div className={`skill-level skill-level--${level}`}>
      <span
        className="skill-level__label"
        style={{ opacity: animate ? 1 : 0 }}
      >
        {label}
      </span>
    </div>
  );
}
