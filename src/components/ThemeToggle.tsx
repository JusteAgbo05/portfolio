import { Moon, Sun, Waves } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const title = theme === 'dark'
    ? t.nav.themeLight
    : theme === 'light'
      ? t.nav.themeOcean
      : t.nav.themeDark;

  return (
    <button
      onClick={toggleTheme}
      aria-label={t.nav.themeChange}
      title={title}
      className="p-1.5 rounded-md flex items-center justify-center"
      style={{ color: 'var(--text-secondary)', border: '0.5px solid var(--line)' }}
    >
      {theme === 'dark' ? <Sun size={16} /> : theme === 'light' ? <Waves size={16} /> : <Moon size={16} />}
    </button>
  );
}