import { Link, Outlet, useLocation } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import campusHeroImg from "../assets/campus-hero.webp";

const UNIVERSITY_INFO = [
    { label: "Course", value: "B.Tech CSE" },
    { label: "Department", value: "Cyber Security" },
    { label: "Semester", value: "Current Semester" },
    { label: "University", value: "K.R. Mangalam University" },
];

const AuthSplitLayout = ({ children }) => {
    const location = useLocation();
    const isLogin = location.pathname !== "/register";

    return (
        <main className="min-h-screen lg:h-screen lg:overflow-hidden w-full grid grid-cols-1 lg:grid-cols-2 bg-[#F3F1ED] dark:bg-[#121620] overflow-x-hidden">
            {/* Left Panel on Desktop: Fixed-height Campus Image & University Info */}
            <section className="relative order-2 lg:order-1 h-72 sm:h-80 lg:h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-hidden">
                <img
                    src={campusHeroImg}
                    alt="K.R. Mangalam University campus"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/55 to-slate-950/92"
                />

                {/* Top-left Branding */}
                <div className="relative z-10 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#6d5bd0] text-white flex items-center justify-center shrink-0 shadow-md">
                        <GraduationCap className="w-5 h-5" />
                    </span>
                    <div>
                        <p className="text-sm sm:text-base font-bold tracking-wide text-white uppercase">
                            Campus
                            <span className="text-[#a78bfa]">Resolve</span>
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-300 tracking-wide">
                            K.R. Mangalam University
                        </p>
                    </div>
                </div>

                {/* Bottom-left Info */}
                <div className="relative z-10 max-w-lg space-y-5">
                    <div className="space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                            Your campus.{" "}
                            <span className="text-[#a78bfa]">
                                Your community.
                            </span>
                        </h2>
                        <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                            Access university clubs, approved campus events, QR passes, and student issue tracking from one portal.
                        </p>
                    </div>

                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-white/15 text-xs sm:text-sm">
                        {UNIVERSITY_INFO.map((item) => (
                            <div key={item.label} className="min-w-0">
                                <dt className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">
                                    {item.label}
                                </dt>
                                <dd className="text-white font-medium mt-0.5 truncate">
                                    {item.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Right Panel on Desktop: Independently Scrollable Authentication Form */}
            <section className="order-1 lg:order-2 lg:h-screen lg:overflow-y-auto flex flex-col p-5 sm:p-8 lg:p-12 bg-[#F3F1ED] dark:bg-[#121620]">
                <div className="w-full max-w-md m-auto space-y-6 py-4">
                    {/* Top Bar: Login/Register Switch & Theme Toggle */}
                    <div className="flex items-center justify-between gap-3">
                        <div
                            role="tablist"
                            aria-label="Authentication mode"
                            className="inline-flex p-1 rounded-full border border-[#DCD7CE] dark:border-[#2c3040] bg-[#FAF9F6] dark:bg-[#1a1d28]"
                        >
                            <Link
                                to="/login"
                                role="tab"
                                aria-selected={isLogin}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold no-underline transition-colors ${
                                    isLogin
                                        ? "bg-[#6d5bd0] text-white"
                                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                                }`}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                role="tab"
                                aria-selected={!isLogin}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold no-underline transition-colors ${
                                    !isLogin
                                        ? "bg-[#6d5bd0] text-white"
                                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                                }`}
                            >
                                Register
                            </Link>
                        </div>

                        <ThemeToggle />
                    </div>

                    {children ?? <Outlet />}
                </div>
            </section>
        </main>
    );
};

export default AuthSplitLayout;
