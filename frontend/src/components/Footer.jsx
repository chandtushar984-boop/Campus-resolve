import { useContext } from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getDashboardPath, normalizeRole } from "../config/navigation";

const Footer = () => {
    const { user, token } = useContext(AuthContext);
    const isAuthenticated = Boolean(token && user);
    const dashboardPath = getDashboardPath(user?.role);
    const role = normalizeRole(user?.role);

    const clubsPath = isAuthenticated
        ? role === "faculty"
            ? "/faculty/clubs"
            : "/student/clubs"
        : "/clubs";
    const eventsPath = isAuthenticated
        ? role === "faculty"
            ? "/faculty/events"
            : "/student/events"
        : "/events";

    return (
        <footer className="bg-[#FAF9F6] dark:bg-[#13141b] border-t border-[#DCD7CE] dark:border-zinc-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
                    {/* Brand & Summary */}
                    <div className="sm:col-span-2 lg:col-span-5 space-y-3">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2.5 no-underline"
                        >
                            <span className="w-8 h-8 rounded-lg bg-[#6d5bd0] text-white flex items-center justify-center shrink-0">
                                <GraduationCap className="w-4 h-4" />
                            </span>
                            <span className="text-base font-bold text-[#1F1F23] dark:text-zinc-100 tracking-tight">
                                Campus
                                <span className="text-[#6d5bd0] dark:text-[#a78bfa]">
                                    Resolve
                                </span>
                            </span>
                        </Link>
                        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            University Club &amp; Event Portal
                        </p>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
                            A unified university platform for discovering student clubs, browsing approved campus events, booking QR passes, and coordinating campus activities.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div className="lg:col-span-3 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                            Navigation
                        </h3>
                        <nav aria-label="Footer navigation">
                            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                                <li>
                                    <Link
                                        to={isAuthenticated ? dashboardPath : "/"}
                                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to={clubsPath}
                                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                    >
                                        Clubs Directory
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to={eventsPath}
                                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                    >
                                        Campus Events
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    {/* Campus Services & Portal */}
                    <div className="lg:col-span-4 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                            Student Resources &amp; Portal
                        </h3>
                        <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                            {isAuthenticated ? (
                                <>
                                    <li>
                                        <Link
                                            to={dashboardPath}
                                            className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                        >
                                            Go to Dashboard
                                        </Link>
                                    </li>
                                    {role === "student" && (
                                        <>
                                            <li>
                                                <Link
                                                    to="/student/my-tickets"
                                                    className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                                >
                                                    My Event Passes
                                                </Link>
                                            </li>
                                            <li>
                                                <Link
                                                    to="/student/my-clubs"
                                                    className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                                >
                                                    My Clubs
                                                </Link>
                                            </li>
                                            <li>
                                                <Link
                                                    to="/student/create-issue"
                                                    className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                                >
                                                    Report an Issue
                                                </Link>
                                            </li>
                                        </>
                                    )}
                                    {role === "faculty" && (
                                        <li>
                                            <Link
                                                to="/faculty/dashboard#student-complaints"
                                                className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                            >
                                                Student Complaints
                                            </Link>
                                        </li>
                                    )}
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            to="/login"
                                            className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                        >
                                            Student &amp; Faculty Login
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/register"
                                            className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
                                        >
                                            Create Student Account
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-6 border-t border-[#DCD7CE] dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        © {new Date().getFullYear()} CampusResolve. All rights reserved.
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        University Club &amp; Event Management System
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
