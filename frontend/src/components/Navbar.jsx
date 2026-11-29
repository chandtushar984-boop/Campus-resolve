import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getDashboardPath } from "../config/navigation";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const dashboardPath = getDashboardPath(user?.role);

    const handleLogout = () => {
        setMobileOpen(false);
        logout();
        navigate("/login");
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/95 dark:bg-[#090909]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#292929] transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 no-underline shrink-0"
                >
                    <span className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <GraduationCap className="w-4 h-4" />
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white text-lg tracking-tight">
                        Campus<span className="text-sky-600 dark:text-sky-400">Resolve</span>
                    </span>
                </Link>

                {/* Desktop Right Controls */}
                <div className="hidden sm:flex items-center gap-3">
                    <ThemeToggle />
                    {token && user ? (
                        <>
                            <Link
                                to={dashboardPath}
                                className="btn-primary no-underline text-xs sm:text-sm"
                            >
                                Go to Dashboard
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="btn-secondary text-xs sm:text-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/"
                                className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-[#b3b3b3] hover:text-sky-600 dark:hover:text-white transition-colors no-underline"
                            >
                                Home
                            </Link>
                            <Link
                                to="/login"
                                className="btn-secondary no-underline text-xs sm:text-sm"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="btn-primary no-underline text-xs sm:text-sm"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Controls */}
                <div className="flex sm:hidden items-center gap-2">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#292929] bg-white dark:bg-[#181818] flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileOpen && (
                <div className="sm:hidden border-t border-slate-200 dark:border-[#292929] bg-white dark:bg-[#121212] px-4 py-3 space-y-2">
                    {token && user ? (
                        <>
                            <Link
                                to={dashboardPath}
                                onClick={() => setMobileOpen(false)}
                                className="btn-primary w-full no-underline"
                            >
                                Go to Dashboard
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="btn-secondary w-full"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/"
                                onClick={() => setMobileOpen(false)}
                                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-[#b3b3b3] hover:bg-slate-100 dark:hover:bg-[#181818] hover:text-slate-900 dark:hover:text-white no-underline"
                            >
                                Home
                            </Link>
                            <Link
                                to="/login"
                                onClick={() => setMobileOpen(false)}
                                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-[#b3b3b3] hover:bg-slate-100 dark:hover:bg-[#181818] hover:text-slate-900 dark:hover:text-white no-underline"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                onClick={() => setMobileOpen(false)}
                                className="btn-primary w-full no-underline"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
