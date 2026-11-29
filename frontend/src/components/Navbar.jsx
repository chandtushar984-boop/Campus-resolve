import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, GraduationCap, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getDashboardPath, getRoleLabel } from "../config/navigation";
import ThemeToggle from "./ThemeToggle";
import LogoutConfirmDialog from "./LogoutConfirmDialog";

const PUBLIC_NAV_LINKS = [
    { label: "Home", path: "/" },
    { label: "Clubs", path: "/clubs" },
    { label: "Events", path: "/events" },
    { label: "Contact", sectionId: "contact" },
];

const SCROLL_THRESHOLD = 90;

const Navbar = () => {
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showLogoutDialog, setShowLogoutDialog] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const userMenuRef = useRef(null);

    const dashboardPath = getDashboardPath(user?.role);
    const roleLabel = getRoleLabel(user?.role);
    const isAuthenticated = Boolean(token && user);

    useEffect(() => {
        setMobileOpen(false);
        setUserMenuOpen(false);
    }, [location.pathname, location.hash]);

    useEffect(() => {
        if (!userMenuOpen) return;

        const handleClickOutside = (event) => {
            if (
                userMenuRef.current &&
                !userMenuRef.current.contains(event.target)
            ) {
                setUserMenuOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setUserMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [userMenuOpen]);

    useEffect(() => {
        const onScroll = () => {
            const nextScrolled = window.scrollY > SCROLL_THRESHOLD;
            setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleLogout = () => {
        setMobileOpen(false);
        setShowLogoutDialog(true);
    };

    const handleConfirmLogout = () => {
        if (isLoggingOut) return;
        setIsLoggingOut(true);
        setShowLogoutDialog(false);
        setMobileOpen(false);
        logout();
        setIsLoggingOut(false);
        navigate("/login");
    };

    const handleNavItemClick = (item) => {
        setMobileOpen(false);
        if (item.path) {
            if (location.pathname === item.path && !location.hash) {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                navigate(item.path);
            }
            return;
        }
        if (location.pathname !== "/") {
            navigate(`/#${item.sectionId}`);
            return;
        }
        const el = document.getElementById(item.sectionId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const isItemActive = (item) =>
        Boolean(item.path && location.pathname === item.path);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
                isScrolled ? "px-3 sm:px-6 pt-3" : "px-0 pt-0"
            }`}
        >
            <nav
                aria-label="Primary navigation"
                className={`mx-auto transition-all duration-300 motion-reduce:transition-none backdrop-blur-md ${
                    isScrolled
                        ? "max-w-5xl rounded-full border border-[#DCD7CE] dark:border-zinc-700/80 bg-[#FAF9F6]/90 dark:bg-[#171820]/90 shadow-lg shadow-zinc-900/8 dark:shadow-black/35 px-4 sm:px-5"
                        : "w-full rounded-none border-b border-[#DCD7CE] dark:border-zinc-800/80 bg-[#FAF9F6]/92 dark:bg-[#0e0f14]/95 shadow-xs shadow-zinc-900/5 px-4 sm:px-6"
                }`}
            >
                <div
                    className={`mx-auto flex items-center justify-between gap-3 transition-all duration-300 motion-reduce:transition-none ${
                        isScrolled ? "h-13" : "max-w-7xl h-16"
                    }`}
                >
                    {/* Brand */}
                    <Link
                        to="/"
                        onClick={() => {
                            setMobileOpen(false);
                            if (location.pathname === "/") {
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                        }}
                        className="flex items-center gap-2.5 no-underline shrink-0"
                    >
                        <span className="w-8 h-8 rounded-lg bg-[#6d5bd0] text-white flex items-center justify-center shrink-0">
                            <GraduationCap className="w-4 h-4" />
                        </span>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100 text-base sm:text-lg tracking-tight">
                            Campus
                            <span className="text-[#6d5bd0] dark:text-[#a78bfa]">
                                Resolve
                            </span>
                        </span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    {!isAuthenticated && (
                        <div className="hidden lg:flex items-center gap-1">
                            {PUBLIC_NAV_LINKS.map((item) => {
                                const active = isItemActive(item);
                                return (
                                    <button
                                        key={item.label}
                                        type="button"
                                        onClick={() => handleNavItemClick(item)}
                                        className={`px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6d5bd0] ${
                                            active
                                                ? "bg-[#6d5bd0]/12 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd]"
                                                : "text-[#27272A] dark:text-zinc-300 hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] hover:bg-[#EAE7E1]/80 dark:hover:bg-zinc-800/70"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Desktop Right Controls */}
                    <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                        <ThemeToggle />
                        {isAuthenticated ? (
                            <div className="relative" ref={userMenuRef}>
                                <button
                                    type="button"
                                    onClick={() => setUserMenuOpen((prev) => !prev)}
                                    aria-haspopup="menu"
                                    aria-expanded={userMenuOpen}
                                    className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full border border-[#DCD7CE] dark:border-zinc-700 bg-[#FAF9F6] dark:bg-zinc-800/90 hover:bg-[#EAE7E1] dark:hover:bg-zinc-700/80 text-[#1F1F23] dark:text-zinc-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6d5bd0] focus-visible:outline-offset-2"
                                >
                                    <span className="w-7 h-7 rounded-full bg-[#6d5bd0] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                    </span>
                                    <span className="text-xs sm:text-sm font-semibold max-w-[140px] truncate">
                                        {user?.name || "Account"}
                                    </span>
                                    <ChevronDown
                                        className={`w-4 h-4 text-zinc-500 dark:text-zinc-400 transition-transform duration-150 ${
                                            userMenuOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                {userMenuOpen && (
                                    <div
                                        role="menu"
                                        aria-label="User account menu"
                                        className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#DCD7CE] dark:border-zinc-700/80 bg-[#FAF9F6] dark:bg-[#1a1d28] shadow-xl shadow-zinc-900/12 dark:shadow-black/50 p-2 space-y-1 z-50"
                                    >
                                        <div className="px-3 py-2 border-b border-[#DCD7CE]/80 dark:border-zinc-700/60 mb-1">
                                            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                                                {user?.name || "User"}
                                            </p>
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                                {roleLabel}
                                            </p>
                                        </div>
                                        <Link
                                            to={dashboardPath}
                                            role="menuitem"
                                            onClick={() => setUserMenuOpen(false)}
                                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-100 hover:bg-[#EAE7E1]/80 dark:hover:bg-zinc-800/80 no-underline transition-colors"
                                        >
                                            <LayoutDashboard className="w-4 h-4 text-[#6d5bd0] dark:text-[#a78bfa] shrink-0" />
                                            <span>My Dashboard</span>
                                        </Link>
                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={() => {
                                                setUserMenuOpen(false);
                                                handleLogout();
                                            }}
                                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                                        >
                                            <LogOut className="w-4 h-4 shrink-0" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-full bg-[#6d5bd0] hover:bg-[#5b48c4] text-white text-xs sm:text-sm font-semibold transition-colors no-underline focus-visible:outline-2 focus-visible:outline-[#8b7ae8] focus-visible:outline-offset-2"
                            >
                                Get Started
                            </Link>
                        )}
                    </div>

                    {/* Mobile / Tablet Controls */}
                    <div className="flex lg:hidden items-center gap-2 shrink-0">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setMobileOpen((prev) => !prev)}
                            className="w-10 h-10 rounded-full border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-200 cursor-pointer"
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                        >
                            {mobileOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile / Tablet Drawer */}
            {mobileOpen && (
                <div
                    className={`lg:hidden mt-2 rounded-2xl border border-[#DCD7CE] dark:border-zinc-800 bg-[#FAF9F6]/95 dark:bg-[#171820]/95 backdrop-blur-md shadow-xl px-4 py-3 space-y-1.5 ${
                        isScrolled
                            ? "max-w-5xl mx-auto"
                            : "max-w-7xl mx-3 sm:mx-6 xl:mx-auto"
                    }`}
                >
                    {isAuthenticated ? (
                        <div className="space-y-2">
                            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#EAE7E1]/60 dark:bg-zinc-800/70 border border-[#DCD7CE] dark:border-zinc-700/70">
                                <span className="w-9 h-9 rounded-full bg-[#6d5bd0] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                </span>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                                        {user?.name || "User"}
                                    </p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                        {roleLabel}
                                    </p>
                                </div>
                            </div>
                            <Link
                                to={dashboardPath}
                                onClick={() => setMobileOpen(false)}
                                className="btn-primary w-full no-underline"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                My Dashboard
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg border border-red-200 dark:border-red-900/50 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            {PUBLIC_NAV_LINKS.map((item) => (
                                <button
                                    key={item.label}
                                    type="button"
                                    onClick={() => handleNavItemClick(item)}
                                    className={`w-full text-left block px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                                        isItemActive(item)
                                            ? "bg-[#6d5bd0]/10 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd]"
                                            : "text-zinc-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-800"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                            <div className="pt-2 border-t border-stone-200 dark:border-zinc-800">
                                <Link
                                    to="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-full bg-[#6d5bd0] hover:bg-[#5b48c4] text-white text-sm font-semibold transition-colors no-underline"
                                >
                                    Get Started
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            )}

            <LogoutConfirmDialog
                isOpen={showLogoutDialog}
                isBusy={isLoggingOut}
                onCancel={() => setShowLogoutDialog(false)}
                onConfirm={handleConfirmLogout}
            />
        </header>
    );
};

export default Navbar;
