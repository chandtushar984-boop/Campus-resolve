import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/themeContext";

const ThemeToggle = ({ className = "" }) => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCD7CE] dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-[#EAE7E1] dark:hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-[#6d5bd0] focus-visible:outline-offset-2 transition-colors cursor-pointer shrink-0 ${className}`}
        >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
    );
};

export default ThemeToggle;
