import { Link } from "react-router-dom";

const Footer = () => {
    return (
<<<<<<< HEAD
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
=======
        <footer className="bg-[#FAF9F6] dark:bg-[#13141b] border-t border-[#DCD7CE] dark:border-zinc-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="space-y-1">
                    <span className="text-sm font-semibold text-[#1F1F23] dark:text-zinc-100">
                        Campus
                        <span className="text-[#6d5bd0] dark:text-[#a78bfa]">
                            Resolve
                        </span>
                        <span className="font-normal text-zinc-500 dark:text-zinc-400">
                            {" "}
                            · University Club &amp; Event Portal
                        </span>
                    </span>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
>>>>>>> origin/main
                        © {new Date().getFullYear()} CampusResolve. All rights reserved.
                    </p>
                </div>

                <nav
                    aria-label="Footer navigation"
<<<<<<< HEAD
                    className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-[#b3b3b3]"
                >
                    <Link
                        to="/"
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
=======
                    className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                >
                    <Link
                        to="/"
                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
>>>>>>> origin/main
                    >
                        Home
                    </Link>
                    <Link
                        to="/clubs"
<<<<<<< HEAD
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
=======
                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
>>>>>>> origin/main
                    >
                        Clubs
                    </Link>
                    <Link
                        to="/events"
<<<<<<< HEAD
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
=======
                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
>>>>>>> origin/main
                    >
                        Events
                    </Link>
                    <Link
                        to="/login"
<<<<<<< HEAD
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
=======
                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
>>>>>>> origin/main
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
<<<<<<< HEAD
                        className="hover:text-sky-600 dark:hover:text-white no-underline transition-colors"
=======
                        className="hover:text-[#6d5bd0] dark:hover:text-[#a78bfa] no-underline transition-colors"
>>>>>>> origin/main
                    >
                        Register
                    </Link>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;
