import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-[#0c0c0c] border-t border-slate-200 dark:border-[#222222] mt-auto transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="space-y-1">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        Campus
                        <span className="text-sky-600 dark:text-sky-400">
                            Resolve
                        </span>
                        <span className="font-normal text-slate-500 dark:text-[#858585]">
                            {" "}
                            · University Grievance &amp; Campus Portal
                        </span>
                    </span>
                    <p className="text-xs text-slate-500 dark:text-[#858585]">
                        © {new Date().getFullYear()} CampusResolve. All rights reserved.
                    </p>
                </div>

                <nav
                    aria-label="Footer navigation"
                    className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-[#b3b3b3]"
                >
                    <Link
                        to="/"
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
                    >
                        Home
                    </Link>
                    <Link
                        to="/clubs"
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
                    >
                        Clubs
                    </Link>
                    <Link
                        to="/events"
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
                    >
                        Events
                    </Link>
                    <Link
                        to="/login"
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
                    >
                        Register
                    </Link>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
