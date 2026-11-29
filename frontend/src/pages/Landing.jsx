import { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, LogIn, UserPlus } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getDashboardPath } from "../config/navigation";
import ThemeToggle from "../components/ThemeToggle";
import campusHeroImg from "../assets/campus-hero.webp";

const Landing = () => {
    const { user, token } = useContext(AuthContext);
    const isAuthenticated = Boolean(token && user);
    const dashboardPath = getDashboardPath(user?.role);

    const studentInfo = [
        { label: "Course", value: user?.course || "B.Tech CSE" },
        { label: "Department", value: "Cyber Security" },
        { label: "Semester", value: user?.semester || "Current Semester" },
        { label: "University", value: "K.R. Mangalam University" },
    ];

    return (
        <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#F3F1ED] dark:bg-[#121620] overflow-x-hidden">
            {/* Left Panel: Campus Image, Branding, Welcome & Student Info */}
            <section className="relative min-h-[46vh] lg:min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-hidden">
                <img
                    src={campusHeroImg}
                    alt="K.R. Mangalam University campus"
                    className="absolute inset-0 w-full h-full object-cover"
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

                {/* Bottom-left Welcome Message & Student Info */}
                <div className="relative z-10 max-w-lg space-y-5 pt-12 lg:pt-0">
                    <div className="space-y-2">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                            Welcome to{" "}
                            <span className="text-[#a78bfa]">CampusResolve</span>
                        </h1>
                        <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                            Your unified university portal for campus clubs, approved events, and student support.
                        </p>
                    </div>

                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-white/15 text-xs sm:text-sm">
                        {studentInfo.map((item) => (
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

            {/* Right Panel: Direct Login & Register Entry */}
            <section className="relative min-h-[54vh] lg:min-h-screen bg-[#F3F1ED] dark:bg-[#121620] flex items-center justify-center p-6 sm:p-10 lg:p-12">
                <div className="absolute top-5 right-5 sm:top-6 sm:right-6">
                    <ThemeToggle />
                </div>

                <div className="w-full max-w-sm space-y-7">
                    <div className="text-center space-y-3">
                        <div className="inline-flex w-12 h-12 rounded-xl bg-[#6d5bd0] text-white items-center justify-center shadow-sm">
                            <GraduationCap className="w-6 h-6" />
                        </div>
                        <div className="space-y-1.5">
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                                Welcome to CampusResolve
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Your campus, your community.
                            </p>
                        </div>
                    </div>

                    {isAuthenticated ? (
                        <div className="space-y-3">
                            <Link
                                to={dashboardPath}
                                className="btn-primary w-full py-3 text-sm no-underline"
                            >
                                Go to Dashboard
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <Link
                                to="/login"
                                className="btn-primary w-full py-3 text-sm no-underline"
                            >
                                <LogIn className="w-4 h-4" />
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="btn-secondary w-full py-3 text-sm no-underline"
                            >
                                <UserPlus className="w-4 h-4" />
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Landing;
