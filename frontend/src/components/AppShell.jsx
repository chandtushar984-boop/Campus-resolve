import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, GraduationCap, LogOut, Menu, User, X } from "lucide-react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import {
    getDashboardPath,
    getRoleLabel,
    normalizeRole,
    ROLE_NAVIGATION,
} from "../config/navigation";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import Footer from "./Footer";
import LogoutConfirmDialog from "./LogoutConfirmDialog";

const AppShell = ({ children, showFooter = false }) => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const [showLogoutDialog, setShowLogoutDialog] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const profileMenuRef = useRef(null);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [notifLoading, setNotifLoading] = useState(false);
    const [notifError, setNotifError] = useState("");

    const fetchNotifications = useCallback(async () => {
        if (!user) return;
        setNotifLoading(true);
        try {
            const res = await api.get("/notifications");
            setNotifications(res.data.notifications || []);
            setUnreadCount(res.data.unreadCount || 0);
            setNotifError("");
        } catch {
            setNotifError("Failed to load notifications.");
        } finally {
            setNotifLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchNotifications();
    }, [fetchNotifications, location.pathname]);

    const handleMarkAllRead = async () => {
        try {
            await api.patch("/notifications/read-all");
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
            setUnreadCount(0);
        } catch {
            // ignore silently
        }
    };

    const handleNotificationClick = async (item) => {
        if (!item.read && item._id) {
            try {
                await api.patch(`/notifications/${item._id}/read`);
                setNotifications((prev) =>
                    prev.map((n) =>
                        n._id === item._id ? { ...n, read: true } : n
                    )
                );
                setUnreadCount((prev) => Math.max(0, prev - 1));
            } catch {
                // ignore silently
            }
        }
        if (item.link) {
            navigate(item.link);
        }
    };

    const role = normalizeRole(user?.role);
    const roleLabel = getRoleLabel(user?.role);
    const navItems = ROLE_NAVIGATION[role] || ROLE_NAVIGATION.student;
    const dashboardPath = getDashboardPath(user?.role);

    useEffect(() => {
        setSidebarOpen(false);
        setProfileMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (!profileMenuOpen) return undefined;

        const handleOutsideClick = (event) => {
            if (
                profileMenuRef.current &&
                !profileMenuRef.current.contains(event.target)
            ) {
                setProfileMenuOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setProfileMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [profileMenuOpen]);

    const handleLogout = () => {
        setProfileMenuOpen(false);
        setShowLogoutDialog(true);
    };

    const handleConfirmLogout = () => {
        if (isLoggingOut) return;
        setIsLoggingOut(true);
        setShowLogoutDialog(false);
        setSidebarOpen(false);
        logout();
        setIsLoggingOut(false);
        navigate("/login");
    };

    const isItemActive = (path) => {
        if (path === "/faculty/dashboard#student-complaints") {
            return (
                ((location.pathname === "/faculty/dashboard" ||
                    location.pathname === "/admin/dashboard") &&
                    location.hash === "#student-complaints") ||
                location.pathname.startsWith("/admin/issue/")
            );
        }
        if (path === "/faculty/dashboard") {
            return (
                (location.pathname === "/faculty/dashboard" ||
                    location.pathname === "/admin/dashboard") &&
                location.hash !== "#student-complaints"
            );
        }
        return location.pathname === path;
    };

    const activeItem = navItems.find((item) => isItemActive(item.path));

    return (
        <div className="min-h-screen flex bg-[#F3F1ED] dark:bg-[#12141c] text-slate-900 dark:text-slate-100">
            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#FAF9F6] dark:bg-[#171923] border-r border-[#DCD7CE] dark:border-[#2a2e3d] flex flex-col transition-transform duration-200 ease-out lg:static lg:translate-x-0 shrink-0 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
                aria-label="Sidebar navigation"
            >
                {/* Sidebar Brand */}
                <div className="h-16 px-5 flex items-center justify-between border-b border-[#DCD7CE] dark:border-[#2a2e3d] shrink-0">
                    <Link
                        to={dashboardPath}
                        className="flex items-center gap-2.5 no-underline"
                    >
                        <span className="w-8 h-8 rounded-lg bg-[#6d5bd0] text-white flex items-center justify-center shrink-0">
                            <GraduationCap className="w-4 h-4" />
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white text-base tracking-tight">
                            Campus<span className="text-[#6d5bd0] dark:text-[#a78bfa]">Resolve</span>
                        </span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:bg-[#EAE7E1] dark:hover:bg-zinc-800 cursor-pointer"
                        aria-label="Close navigation menu"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Role Context */}
                <div className="px-4 pt-4 pb-2">
                    <div className="px-3 py-2 rounded-lg bg-[#F3F1ED] dark:bg-[#1f2230] border border-[#DCD7CE] dark:border-[#2e3346]">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Portal
                        </p>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                            {roleLabel} Workspace
                        </p>
                    </div>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto" aria-label="Role navigation">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = isItemActive(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors min-h-[42px] ${
                                    active
                                        ? "bg-[#6d5bd0]/12 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd]"
                                        : "text-slate-600 dark:text-slate-300 hover:bg-[#EAE7E1]/70 dark:hover:bg-[#222636] hover:text-slate-900 dark:hover:text-white"
                                }`}
                            >
                                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#6d5bd0] dark:text-[#a78bfa]" : "text-slate-400 dark:text-slate-500"}`} />
                                <span className="truncate">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Column */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Navbar */}
                <header className="sticky top-0 z-30 h-16 bg-[#FAF9F6]/95 dark:bg-[#171923]/95 backdrop-blur-xs border-b border-[#DCD7CE] dark:border-[#2a2e3d] px-4 sm:px-6 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer shrink-0"
                            aria-label="Open navigation menu"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                                {activeItem?.label || `${roleLabel} Portal`}
                            </p>
                            <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 truncate">
                                University Club &amp; Event Management System
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <ThemeToggle />
                        <NotificationBell
                            notifications={notifications}
                            unreadCount={unreadCount}
                            isLoading={notifLoading}
                            error={notifError}
                            onMarkAllRead={handleMarkAllRead}
                            onNotificationClick={handleNotificationClick}
                        />
                        <div
                            ref={profileMenuRef}
                            className="relative pl-2 border-l border-[#DCD7CE] dark:border-[#2a2e3d]"
                        >
                            <button
                                type="button"
                                onClick={() => setProfileMenuOpen((prev) => !prev)}
                                aria-haspopup="menu"
                                aria-expanded={profileMenuOpen}
                                aria-label="Open profile menu"
                                className="flex items-center gap-2.5 px-2 py-1 rounded-full hover:bg-[#EAE7E1]/80 dark:hover:bg-[#222636] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6d5bd0]"
                            >
                                <div className="w-8 h-8 rounded-full bg-[#6d5bd0] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                                <div className="hidden md:block text-left">
                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight max-w-[140px] truncate">
                                        {user?.name || "User"}
                                    </p>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                                        {roleLabel}
                                    </p>
                                </div>
                                <ChevronDown
                                    className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-150 ${
                                        profileMenuOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {profileMenuOpen && (
                                <div
                                    role="menu"
                                    aria-label="User profile menu"
                                    className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[#DCD7CE] dark:border-[#2c3040] bg-[#FAF9F6] dark:bg-[#1a1d28] shadow-xl shadow-slate-900/15 dark:shadow-black/50 p-1.5 space-y-1 z-50"
                                >
                                    <div className="md:hidden px-3 py-2 border-b border-[#DCD7CE]/70 dark:border-[#2a2e3d] mb-1">
                                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                                            {user?.name || "User"}
                                        </p>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                            {roleLabel}
                                        </p>
                                    </div>
                                    <Link
                                        to="/profile"
                                        role="menuitem"
                                        onClick={() => setProfileMenuOpen(false)}
                                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium no-underline transition-colors ${
                                            location.pathname === "/profile"
                                                ? "bg-[#6d5bd0]/12 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd]"
                                                : "text-slate-700 dark:text-slate-200 hover:bg-[#EAE7E1]/80 dark:hover:bg-[#222636]"
                                        }`}
                                    >
                                        <User className="w-4 h-4 text-[#6d5bd0] dark:text-[#a78bfa] shrink-0" />
                                        <span>View Profile</span>
                                    </Link>
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                                    >
                                        <LogOut className="w-4 h-4 shrink-0" />
                                        <span>Log Out</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 min-w-0">{children}</main>

                {showFooter && <Footer />}
            </div>

            <LogoutConfirmDialog
                isOpen={showLogoutDialog}
                isBusy={isLoggingOut}
                onCancel={() => setShowLogoutDialog(false)}
                onConfirm={handleConfirmLogout}
            />
        </div>
    );
};

export default AppShell;
