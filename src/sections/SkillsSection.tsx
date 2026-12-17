import {
  SiCss,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJupyter,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { useState } from 'react';
import { SkillCard } from '../components/SkillCard';
import type { SkillLevel } from '../components/SkillBar';
import { useLanguage } from '../i18n/LanguageContext';

interface Skill {
  name: string;
  level: SkillLevel;
  icon?: IconType;
  mark?: string;
}

interface SkillCategory {
  id: string;
  label: string;
  labelEn: string;
  accent: 'cyan' | 'amber';
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    id: 'mathematics',
    label: 'Bases mathématiques',
    labelEn: 'Mathematical foundations',
    accent: 'amber',
    skills: [
      { name: 'Probabilités', level: 'fundamentals', mark: 'P' },
      { name: 'Statistiques', level: 'fundamentals', mark: 'σ' },
      { name: 'Algèbre linéaire', level: 'fundamentals', mark: 'Ax' },
      { name: 'Analyse mathématique', level: 'fundamentals', mark: '∫' },
      { name: 'Mathématiques discrètes', level: 'fundamentals', mark: 'ℕ' },
    ],
  },
  {
    id: 'programming',
    label: 'Langages de programmation',
    labelEn: 'Programming languages',
    accent: 'cyan',
    skills: [
      { name: 'JavaScript', level: 'applied', icon: SiJavascript },
      { name: 'TypeScript', level: 'applied', icon: SiTypescript },
      { name: 'Python', level: 'applied', icon: SiPython },
      { name: 'PHP', level: 'applied', icon: SiPhp },
    ],
  },
  {
    id: 'ai-data',
    label: 'IA et données',
    labelEn: 'AI & data',
    accent: 'amber',
    skills: [
      { name: 'Machine Learning', level: 'learning', mark: 'ML' },
      { name: 'Deep Learning', level: 'learning', mark: 'DL' },
      { name: 'Analyse et traitement des données', level: 'applied', mark: 'Σ' },
      { name: 'Jupyter', level: 'applied', icon: SiJupyter },
      { name: 'Vision par ordinateur', level: 'applied', mark: 'CV' },
    ],
  },
  {
    id: 'backend',
    label: 'Développement backend',
    labelEn: 'Back-end development',
    accent: 'cyan',
    skills: [
      { name: 'Node.js', level: 'fundamentals', icon: SiNodedotjs },
      { name: 'Laravel', level: 'applied', icon: SiLaravel },
      { name: 'FastAPI', level: 'fundamentals', icon: SiFastapi },
      { name: 'API REST', level: 'applied', mark: 'API' },
    ],
  },
  {
    id: 'frontend',
    label: 'Développement frontend',
    labelEn: 'Front-end development',
    accent: 'cyan',
    skills: [
      { name: 'HTML5', level: 'applied', icon: SiHtml5 },
      { name: 'CSS', level: 'applied', icon: SiCss },
      { name: 'Tailwind CSS', level: 'applied', icon: SiTailwindcss },
      { name: 'React.js', level: 'applied', icon: SiReact },
      { name: 'Vue.js', level: 'fundamentals', icon: SiVuedotjs },
    ],
  },
  {
    id: 'databases',
    label: 'Bases de données',
    labelEn: 'Databases',
    accent: 'amber',
    skills: [
      { name: 'PostgreSQL', level: 'fundamentals', icon: SiPostgresql },
      { name: 'MySQL', level: 'applied', icon: SiMysql },
      { name: 'SQLite', level: 'fundamentals', icon: SiSqlite },
    ],
  },
  {
    id: 'tools',
    label: 'Outils',
    labelEn: 'Tools',
    accent: 'cyan',
    skills: [
      { name: 'Git', level: 'applied', icon: SiGit },
      { name: 'GitHub', level: 'applied', icon: SiGithub },
      { name: 'Linux', level: 'fundamentals', icon: SiLinux },
      { name: 'VS Code', level: 'applied', mark: 'VS' },
      { name: 'Docker', level: 'fundamentals', icon: SiDocker },
      { name: 'Jenkins', level: 'learning', icon: SiJenkins },
    ],
  },
  {
    id: 'personal',
    label: 'Qualités personnelles',
    labelEn: 'Personal qualities',
    accent: 'amber',
    skills: [
      { name: 'Résolution de problèmes', level: 'applied', mark: 'Δ' },
      { name: 'Leadership académique', level: 'applied', mark: 'L' },
      { name: 'Rigueur', level: 'applied', mark: 'R' },
      { name: 'Gestion de projet', level: 'applied', mark: 'G' },
      { name: 'Travail en équipe', level: 'applied', mark: '↗' },
    ],
  },
];

export function SkillsSection() {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const selectedCategory = categories.find((category) => category.id === activeCategory) ?? categories[0];

  return (
    <section id="competences" className="px-6 py-24 max-w-6xl mx-auto">
      <p
        className="text-xs tracking-widest mb-3"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
      >
        {t.skills.eyebrow}
      </p>
      <h2 className="text-2xl font-medium mb-4" style={{ color: 'var(--text)' }}>
        {t.skills.title}
      </h2>
      <p className="text-sm leading-relaxed max-w-2xl mb-10" style={{ color: 'var(--text-secondary)' }}>
        {t.skills.intro}
      </p>

      <div className="skills-layout">
        <div className="skills-categories" role="tablist" aria-label={t.skills.categoriesLabel}>
          {categories.map((category) => {
            const isActive = category.id === selectedCategory.id;

            return (
              <button
                key={category.id}
                id={`skill-tab-${category.id}`}
                className={`skills-category${isActive ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="skills-panel"
                onClick={() => setActiveCategory(category.id)}
              >
                <span>{lang === 'en' ? category.labelEn : category.label}</span>
                <span className="skills-category__count" aria-hidden="true">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="skills-panel"
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${selectedCategory.id}`}
          key={selectedCategory.id}
        >
          <div className="skills-grid">
            {selectedCategory.skills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                level={skill.level}
                icon={skill.icon}
                mark={skill.mark}
                accent={selectedCategory.accent}
                delayMs={index * 45}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}