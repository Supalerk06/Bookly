import { useTheme } from "../context/ThemeContext";
import { Icon } from "./Icon";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-outline bg-background text-on-surface hover:bg-surface-hover transition-colors duration-state-change cursor-pointer"
    >
      <Icon
        name={isDark ? "light_mode" : "dark_mode"}
        className="text-[20px]"
      />
    </button>
  );
}
