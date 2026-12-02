const THEME_STORAGE_KEY = 'rnd_tech_insight_theme_v1';
const VALID_THEMES = ['light', 'dark'];

function isBrowser() {
  return typeof window !== 'undefined';
}

/**
 * 저장된 테마('light' | 'dark')를 불러오며, 없으면 OS 테마 설정을 따릅니다.
 */
export function loadTheme() {
  if (!isBrowser()) return 'light';

  try {
    const saved = window.localStorage?.getItem(THEME_STORAGE_KEY);
    if (VALID_THEMES.includes(saved)) {
      return saved;
    }
  } catch (error) {
    console.error('테마 불러오기 실패:', error);
  }

  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  return 'light';
}

/**
 * 선택한 테마를 DOM(<html class="dark">)과 localStorage에 반영합니다.
 */
export function applyTheme(theme) {
  const nextTheme = VALID_THEMES.includes(theme) ? theme : 'light';

  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.toggle('dark', nextTheme === 'dark');
    root.style.colorScheme = nextTheme;
  }

  if (isBrowser()) {
    try {
      window.localStorage?.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.error('테마 저장 실패:', error);
    }
  }

  return nextTheme;
}
