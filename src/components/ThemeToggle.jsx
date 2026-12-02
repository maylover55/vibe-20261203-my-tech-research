import { Moon, Sun } from 'lucide-react';

const THEME_OPTIONS = [
  { id: 'light', label: '라이트', Icon: Sun },
  { id: 'dark', label: '다크', Icon: Moon },
];

export default function ThemeToggle({ theme, onChange }) {
  return (
    <div
      role="group"
      aria-label="테마 선택"
      className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/90 dark:bg-slate-900/90
                 border border-gray-200 dark:border-slate-700 shadow-sm"
    >
      {THEME_OPTIONS.map((option) => {
        const { id, label, Icon } = option;
        const isSelected = theme === id;

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isSelected
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-sm'
                : 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
