import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Shield, Users } from "lucide-react";
import api from "../services/api.js";
import { AuthContext } from "../context/AuthContext.jsx";
import { getDashboardPath } from "../config/navigation.js";
import { Toast } from "../utils/toast.js";

const STUDENT_EMAIL_REGEX = /^\d{10}@krmu\.edu\.in$/;
const ADMIN_EMAIL = "admin@krmu.edu.in";

const DEMO_OPTIONS = {
    student: { role: "student", label: "Demo Student", icon: Users },
    admin: { role: "admin", label: "Demo Admin", icon: Shield },
};

const LOGIN_ROLES = [
    {
        id: "student",
        title: "As a Student",
        subtitle: "Student Portal",
        icon: GraduationCap,
    },
    {
        id: "admin",
        title: "As an Admin",
        subtitle: "Admin Portal",
        icon: Shield,
    },
];

const Login = () => {
    const navigate = useNavigate();
    const { user, token, setUser, setToken } = useContext(AuthContext);

    const [loginType, setLoginType] = useState("student");
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [fieldErrors, setFieldErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [demoLoadingRole, setDemoLoadingRole] = useState("");

    useEffect(() => {
        if (token && user) {
            navigate(getDashboardPath(user.role), { replace: true });
        }
    }, [token, user, navigate]);

    const handleSelectLoginType = (nextType) => {
        setLoginType(nextType);
        setFieldErrors({});
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
    };

    const validate = () => {
        const errors = {};
        const email = formData.email.trim();

        if (!email) {
            errors.email =
                loginType === "admin"
                    ? "Admin ID or email is required."
                    : "Student ID or email is required.";
        } else if (
            email !== ADMIN_EMAIL &&
            !STUDENT_EMAIL_REGEX.test(email) &&
            !email.endsWith("@krmu.edu.in")
        ) {
            errors.email = "Enter your university email (@krmu.edu.in).";
        }

        if (!formData.password) {
            errors.password = "Password is required.";
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const completeLogin = (nextToken, nextUser, message) => {
        localStorage.setItem("token", nextToken);
        localStorage.setItem("user", JSON.stringify(nextUser));
        setToken(nextToken);
        setUser(nextUser);

        Toast.fire({
            icon: "success",
            title: message || "Login successful",
        });

        navigate(getDashboardPath(nextUser.role));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsLoading(true);
        try {
            const response = await api.post("/auth/login", {
                ...formData,
                loginAs: loginType,
            });
            completeLogin(
                response.data.token,
                response.data.user,
                "Login successful"
            );
        } catch (err) {
            Toast.fire({
                icon: "error",
                title:
                    err.response?.data?.message ||
                    "Login failed. Check your credentials.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDemoLogin = async (role) => {
        setDemoLoadingRole(role);
        try {
            const response = await api.post("/auth/demo-login", { role });
            completeLogin(
                response.data.token,
                response.data.user,
                `Signed in as ${response.data.user.name}`
            );
        } catch (err) {
            Toast.fire({
                icon: "error",
                title:
                    err.response?.data?.message ||
                    "Demo login is unavailable right now.",
            });
        } finally {
            setDemoLoadingRole("");
        }
    };

    const isAdminMode = loginType === "admin";
    const activeDemoOption = isAdminMode
        ? DEMO_OPTIONS.admin
        : DEMO_OPTIONS.student;
    const DemoIcon = activeDemoOption.icon;
    const isDemoBusy = demoLoadingRole === activeDemoOption.role;

    return (
        <div>
            <div className="mb-5">
                <div className="inline-flex w-11 h-11 rounded-xl bg-[#6d5bd0] items-center justify-center shadow-sm mb-3 text-white">
                    {isAdminMode ? (
                        <Shield className="w-5 h-5" />
                    ) : (
                        <GraduationCap className="w-5 h-5" />
                    )}
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {isAdminMode ? "Admin Login" : "Welcome back"}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    {isAdminMode
                        ? "Sign in with your administrator credentials"
                        : "Sign in to your CampusResolve student account"}
                </p>
            </div>

            {/* Role Selection Cards */}
            <div
                role="radiogroup"
                aria-label="Select login type"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5"
            >
                {LOGIN_ROLES.map((item) => {
                    const Icon = item.icon;
                    const selected = loginType === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => handleSelectLoginType(item.id)}
                            className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6d5bd0] ${
                                selected
                                    ? "border-[#6d5bd0] bg-[#6d5bd0]/10 dark:bg-[#6d5bd0]/20 ring-1 ring-[#6d5bd0]"
                                    : "border-[#DCD7CE] dark:border-[#2c3040] bg-[#FAF9F6] dark:bg-[#1a1d28] hover:border-[#6d5bd0]/50"
                            }`}
                        >
                            <span
                                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                    selected
                                        ? "bg-[#6d5bd0] text-white"
                                        : "bg-[#EAE7E1] dark:bg-[#222636] text-slate-600 dark:text-slate-300"
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                                <p
                                    className={`text-sm font-semibold leading-tight ${
                                        selected
                                            ? "text-[#5b48c4] dark:text-[#c4b5fd]"
                                            : "text-slate-800 dark:text-slate-100"
                                    }`}
                                >
                                    {item.title}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                                    {item.subtitle}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="card p-6 sm:p-8 space-y-5">
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                        <label htmlFor="login-email" className="form-label">
                            {isAdminMode
                                ? "Admin ID / Email"
                                : "Student ID / Email"}
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            name="email"
                            placeholder={
                                isAdminMode
                                    ? "admin@krmu.edu.in"
                                    : "2301010001@krmu.edu.in"
                            }
                            value={formData.email}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                        {fieldErrors.email && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {fieldErrors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="login-password" className="form-label">
                            Password
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                        {fieldErrors.password && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {fieldErrors.password}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || Boolean(demoLoadingRole)}
                        className="btn-primary w-full py-2.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading
                            ? "Signing in..."
                            : isAdminMode
                              ? "Sign In as Admin"
                              : "Sign In"}
                    </button>
                </form>

                {/* Quick Demo Access (Demo Student / Demo Admin) */}
                <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center mb-3">
                        Quick Demo Access
                    </p>
                    <div className="grid grid-cols-1 gap-2.5">
                        <button
                            type="button"
                            onClick={() => handleDemoLogin(activeDemoOption.role)}
                            disabled={isLoading || Boolean(demoLoadingRole)}
                            className="btn-secondary text-xs px-2.5 py-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <DemoIcon className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">
                                {isDemoBusy
                                    ? "Signing in..."
                                    : activeDemoOption.label}
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-5 min-h-[24px] text-center text-sm text-slate-500 dark:text-slate-400">
                {!isAdminMode ? (
                    <p>
                        Don&apos;t have an account?{" "}
                        <Link
                            to="/register"
                            className="font-semibold text-[#6d5bd0] dark:text-[#a78bfa] hover:underline"
                        >
                            Register here
                        </Link>
                    </p>
                ) : (
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                        Administrator access · Demo Admin is for evaluation only
                    </p>
                )}
            </div>
        </div>
    );
};

export default Login;
