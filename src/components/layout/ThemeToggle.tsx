import { Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
      title={isDark ? 'Mode clair' : 'Mode sombre'}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border transition-colors cursor-pointer ${
        compact
          ? 'h-9 w-9 border-white/20 bg-white/10 text-white hover:bg-white/20'
          : 'h-9 px-3 border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#1A2740] text-[#334155] dark:text-[#E2E8F0] hover:bg-[#F1F5F9] dark:hover:bg-[#243452]'
      }`}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {!compact && <span className="hidden sm:inline text-xs font-medium">{isDark ? 'Clair' : 'Sombre'}</span>}
    </button>
  );
}
