import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/themeContext";

const ThemeToggle = ({ className = "" }) => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`relative inline-flex h-8 w-15 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-[#090909] ${
                isDark
                    ? "bg-[#181818] border border-[#292929] shadow-inner"
                    : "bg-slate-100 border border-slate-300 shadow-inner"
            } ${className}`}
        >
            <span className="sr-only">Toggle dark mode</span>

            {/* Sun icon indicator background */}
            <span
                className={`absolute left-1.5 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
                    isDark ? "opacity-25 text-slate-500" : "opacity-0"
                }`}
            >
                <Sun className="w-3.5 h-3.5" />
            </span>

            {/* Moon icon indicator background */}
            <span
                className={`absolute right-1.5 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
                    isDark ? "opacity-0" : "opacity-35 text-slate-500"
                }`}
            >
                <Moon className="w-3.5 h-3.5" />
            </span>

            {/* Sliding knob with active theme icon */}
            <span
                className={`inline-flex h-6.5 w-6.5 transform items-center justify-center rounded-full shadow-md transition-transform duration-200 ease-in-out ${
                    isDark
                        ? "translate-x-7 bg-[#0b0b0b] border border-[#292929] text-sky-400"
                        : "translate-x-0.5 bg-white border border-slate-200 text-amber-500"
                }`}
            >
                {isDark ? (
                    <Moon className="w-3.5 h-3.5" />
                ) : (
                    <Sun className="w-3.5 h-3.5" />
                )}
            </span>
        </button>
    );
};

export default ThemeToggle;
