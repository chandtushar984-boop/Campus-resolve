
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Eye, EyeOff } from "lucide-react";
import api from "../services/api";
import { Toast } from "../utils/toast.js";
import { AuthContext } from "../context/AuthContext.jsx";
import { getDashboardPath } from "../config/navigation.js";
import { COURSE_OPTIONS } from "../config/courses.js";

const STUDENT_EMAIL_REGEX = /^\d{10}@krmu\.edu\.in$/;
const ROLL_NO_REGEX = /^\d{10}$/;

const semOptions = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

const Register = () => {
    const navigate = useNavigate();
    const { user, token, setUser, setToken } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        rollNo: "",
        course: "",
        semester: "",
    });

    const [fieldErrors, setFieldErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (token && user) {
            navigate(getDashboardPath(user.role), { replace: true });
        }
    }, [token, user, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        const nextValue =
            name === "rollNo" ? value.replace(/\D/g, "").slice(0, 10) : value;

        setFormData((prev) => ({ ...prev, [name]: nextValue }));
        setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const errors = {};

        if (!ROLL_NO_REGEX.test(formData.rollNo)) {
            errors.rollNo = "Roll number must be exactly 10 digits.";
        }

        if (!STUDENT_EMAIL_REGEX.test(formData.email)) {
            errors.email =
                "Email must be in the format 10digitrollnumber@krmu.edu.in";
        } else {
            const emailRoll = formData.email.split("@")[0];

            if (emailRoll !== formData.rollNo) {
                errors.email = "Email roll number must match the Roll Number.";
            }
        }

        if (!formData.course) {
            errors.course = "Please select a course.";
        }

        if (!formData.semester) {
            errors.semester = "Please select your semester.";
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
<<<<<<< HEAD
        if (isLoading || !validate()) return;
=======

        if (!validate()) return;
>>>>>>> origin/main

        setIsLoading(true);

        try {
<<<<<<< HEAD
            const response = await api.post("/auth/register", formData);
            const nextToken = response.data?.token;
            const nextUser = response.data?.user;
=======
            const response = await api.post("/auth/register", {
                ...formData,
                name: formData.name.trim(),
                email: formData.email.trim(),
            });
>>>>>>> origin/main

            Toast.fire({
                icon: "success",
                title: response.data?.message || "Registration successful",
            });

<<<<<<< HEAD
            if (nextToken && nextUser) {
                localStorage.setItem("token", nextToken);
                localStorage.setItem("user", JSON.stringify(nextUser));
                setToken(nextToken);
                setUser(nextUser);
                navigate(getDashboardPath(nextUser.role), { replace: true });
            } else {
                navigate("/login");
            }
=======
            navigate("/login");
>>>>>>> origin/main
        } catch (err) {
            Toast.fire({
                icon: "error",
                title: err.response?.data?.message || "Registration failed.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
<<<<<<< HEAD
        <div>
            <div className="mb-6">
                <div className="inline-flex w-11 h-11 rounded-xl bg-[#6d5bd0] items-center justify-center shadow-sm mb-3 text-white">
                    <UserPlus className="w-5 h-5" />
=======
        <div className="min-h-[calc(100vh-130px)] flex items-center justify-center p-4 bg-slate-50 dark:bg-[#090909] py-10 transition-colors duration-200">
            <div className="w-full max-w-lg">
                <div className="text-center mb-7">
                    <div className="inline-flex w-12 h-12 rounded-xl bg-sky-600 items-center justify-center shadow-xs mb-4 text-white">
                        <UserPlus className="w-6 h-6" />
                    </div>

                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        Create your account
                    </h1>
                    <p className="text-slate-500 dark:text-[#858585] text-sm mt-1">
                        Student registration for CampusResolve
                    </p>
>>>>>>> origin/main
                </div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Create your account
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    Student registration for CampusResolve
                </p>
            </div>

<<<<<<< HEAD
            <div className="card p-6 sm:p-8">
                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    noValidate
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
=======
                <div className="card p-6 sm:p-8">
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4"
                        noValidate
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="reg-name" className="form-label">
                                    Full Name
                                </label>

                                <input
                                    id="reg-name"
                                    type="text"
                                    name="name"
                                    placeholder="Rahul Sharma"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="form-input"
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="reg-roll" className="form-label">
                                    Roll Number
                                </label>

                                <input
                                    id="reg-roll"
                                    type="text"
                                    name="rollNo"
                                    placeholder="2301010001"
                                    inputMode="numeric"
                                    maxLength={10}
                                    value={formData.rollNo}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                />

                                {fieldErrors.rollNo && (
                                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                        {fieldErrors.rollNo}
                                    </p>
                                )}
                            </div>
                        </div>

>>>>>>> origin/main
                        <div>
                            <label htmlFor="reg-name" className="form-label">
                                Full Name
                            </label>

                            <input
                                id="reg-name"
                                type="text"
                                name="name"
                                placeholder="Rahul Sharma"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                autoComplete="email"
                                required
                            />
<<<<<<< HEAD
                        </div>
                        <div>
                            <label htmlFor="reg-roll" className="form-label">
                                Roll Number
                            </label>
                            <input
                                id="reg-roll"
                                type="text"
                                name="rollNo"
                                placeholder="2301010001"
                                inputMode="numeric"
                                maxLength={10}
                                value={formData.rollNo}
                                onChange={handleChange}
                                className="form-input"
                                required
                            />
                            {fieldErrors.rollNo && (
=======

                            {fieldErrors.email && (
>>>>>>> origin/main
                                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                    {fieldErrors.rollNo}
                                </p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="reg-email" className="form-label">
                            Email Address
                        </label>
                        <input
                            id="reg-email"
                            type="email"
                            name="email"
                            placeholder="2301010001@krmu.edu.in"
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
                        <label htmlFor="reg-password" className="form-label">
                            Password
                        </label>
                        <input
                            id="reg-password"
                            type="password"
                            name="password"
                            placeholder="Create a strong password"
                            value={formData.password}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="reg-course" className="form-label">
                                Course
                            </label>
<<<<<<< HEAD
                            <select
                                id="reg-course"
                                name="course"
                                value={formData.course}
                                onChange={handleChange}
                                className="form-input"
                                required
                            >
                                <option value="">Select your course</option>
                                {COURSE_OPTIONS.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>
                            {fieldErrors.course && (
                                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                    {fieldErrors.course}
                                </p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="reg-semester" className="form-label">
                                SEMESTER
                            </label>
                            <select
                                id="reg-semester"
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                                className="form-input"
                                required
                            >
                                <option value="">Select Sem</option>
                                {semOptions.map((sem) => (
                                    <option key={sem} value={sem}>
                                        {sem}
                                    </option>
                                ))}
                            </select>
                            {fieldErrors.semester && (
                                <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                    {fieldErrors.semester}
                                </p>
                            )}
=======
                            <div className="relative">
                                <input
                                    id="reg-password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create a strong password (min 6 characters)"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="form-input pr-12"
                                    autoComplete="new-password"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="reg-course" className="form-label">
                                    Course
                                </label>

                                <select
                                    id="reg-course"
                                    name="course"
                                    value={formData.course}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Select your course</option>

                                    {courseOptions.map((c) => (
                                        <option key={c} value={c}>
                                            {c}
                                        </option>
                                    ))}
                                </select>

                                {fieldErrors.course && (
                                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                        {fieldErrors.course}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="reg-semester" className="form-label">
                                    Semester
                                </label>

                                <input
                                    id="reg-semester"
                                    type="text"
                                    name="semester"
                                    placeholder="5th"
                                    value={formData.semester}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                />
                            </div>
>>>>>>> origin/main
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary w-full py-2.5 text-sm mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Creating account..." : "Create Account"}
                    </button>
                </form>
            </div>

            <p className="text-center mt-5 text-sm text-slate-500 dark:text-slate-400">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-[#6d5bd0] dark:text-[#a78bfa] hover:underline"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
};

export default Register;
