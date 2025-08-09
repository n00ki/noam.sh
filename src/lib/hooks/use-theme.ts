import { setMode, userPrefersMode } from 'mode-watcher';

/**
 * Toggles between light and dark theme modes
 */
export function cycleThemeMode(): void {
  const currentUserMode = userPrefersMode.current;
  if (currentUserMode === 'light') {
    setMode('dark');
  } else {
    setMode('light');
  }
}

/**
 * Sets up a keyboard listener for theme cycling.
 * Listens for 't' key and cycles through themes.
 * Ignores key presses when typing in input fields.
 *
 * @returns Cleanup function to remove the event listener
 */
export function setupThemeCyclingKeyListener(): () => void {
  const keyListener = (e: KeyboardEvent) => {
    // Ignore key presses when typing in input fields
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }

    if (e.key === 't') {
      cycleThemeMode();
    }
  };

  window.addEventListener('keydown', keyListener);

  // Return cleanup function
  return () => {
    window.removeEventListener('keydown', keyListener);
  };
}

/**
 * Custom hook for theme cycling with keyboard support.
 */
export function useTheme() {
  return {
    cycleMode: cycleThemeMode,
    setupKeyListener: setupThemeCyclingKeyListener
  };
}
