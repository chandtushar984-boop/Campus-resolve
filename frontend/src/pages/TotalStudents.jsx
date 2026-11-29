import { useEffect, useMemo, useState } from "react";
import { AlertCircle, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import api from "../services/api";
import Loader from "../components/Loader";
import { COURSE_OPTIONS, normalizeCourseName } from "../config/courses";

const PAGE_SIZE = 10;

const formatDate = (date) => {
    if (!date) return "—";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const getRoleBadgeLabel = (role) => {
    if (role === "club_head") return "Club Head";
    if (role === "co_head") return "Co-Head";
    return "Student";
};

const TotalStudents = () => {
    const [students, setStudents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("All");
    const [semesterFilter, setSemesterFilter] = useState("All");
    const [page, setPage] = useState(1);

    useEffect(() => {
        let isMounted = true;
        api.get("/analytics/faculty/students")
            .then((res) => {
                if (!isMounted) return;
                setStudents(res.data.students || []);
                setError("");
            })
            .catch((err) => {
                if (!isMounted) return;
                setError(
                    err.response?.data?.message ||
                        "Failed to load registered students."
                );
            })
            .finally(() => {
                if (isMounted) setIsLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const courseOptions = useMemo(() => {
        const seen = new Set(COURSE_OPTIONS);
        const extra = [];
        students.forEach((s) => {
            const normalized = normalizeCourseName(s.course);
            if (normalized && !seen.has(normalized)) {
                seen.add(normalized);
                extra.push(normalized);
            }
        });
        return [...COURSE_OPTIONS, ...extra.sort((a, b) => a.localeCompare(b))];
    }, [students]);

    const semesterOptions = useMemo(() => {
        const set = new Set();
        students.forEach((s) => {
            if (s.semester) set.add(s.semester);
        });
        return Array.from(set).sort((a, b) => a.localeCompare(b));
    }, [students]);

    const filteredStudents = useMemo(() => {
        const q = search.trim().toLowerCase();
        return students.filter((student) => {
            if (q) {
                const matchesQuery = [
                    student.name,
                    student.rollNo,
                    student.email,
                ].some((val) => val?.toLowerCase().includes(q));
                if (!matchesQuery) return false;
            }
            if (
                courseFilter !== "All" &&
                normalizeCourseName(student.course) !== courseFilter
            ) {
                return false;
            }
            if (
                semesterFilter !== "All" &&
                student.semester !== semesterFilter
            ) {
                return false;
            }
            return true;
        });
    }, [students, search, courseFilter, semesterFilter]);

    useEffect(() => {
        setPage(1);
    }, [search, courseFilter, semesterFilter]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredStudents.length / PAGE_SIZE)
    );
    const currentPage = Math.min(page, totalPages);
    const paginatedStudents = useMemo(() => {
        const start = (currentPage - 1) * PAGE_SIZE;
        return filteredStudents.slice(start, start + PAGE_SIZE);
    }, [filteredStudents, currentPage]);

    if (isLoading) return <Loader label="Loading registered students..." />;

    return (
        <div className="page-wrapper space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="page-title">Total Students</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Registered student accounts included in the Total Registered Students metric
                    </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#DCD7CE] dark:border-[#2c3040] bg-[#FAF9F6] dark:bg-[#1a1d28] text-sm font-semibold text-slate-800 dark:text-slate-100 shrink-0 self-start sm:self-auto">
                    <GraduationCap className="w-4 h-4 text-[#6d5bd0] dark:text-[#a78bfa]" />
                    <span>{students.length} Total Students</span>
                </div>
            </div>

            <section className="card p-6">
                {error && (
                    <div className="mb-4 flex items-center gap-2.5 p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {students.length === 0 && !error ? (
                    <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                        No registered student accounts found.
                    </div>
                ) : (
                    <>
                        {/* Search & Filters */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                            <input
                                type="text"
                                placeholder="Search name, roll no, email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="form-input lg:col-span-2"
                                aria-label="Search students"
                            />
                            <select
                                value={courseFilter}
                                onChange={(e) => setCourseFilter(e.target.value)}
                                className="form-input"
                                aria-label="Filter by course"
                            >
                                <option value="All">All Courses</option>
                                {courseOptions.map((course) => (
                                    <option key={course} value={course}>
                                        {course}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={semesterFilter}
                                onChange={(e) =>
                                    setSemesterFilter(e.target.value)
                                }
                                className="form-input"
                                aria-label="Filter by semester"
                            >
                                <option value="All">All Semesters</option>
                                {semesterOptions.map((sem) => (
                                    <option key={sem} value={sem}>
                                        {sem}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {filteredStudents.length === 0 ? (
                            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                                No students match your search or filters.
                            </div>
                        ) : (
                            <>
                                {/* Desktop Table */}
                                <div className="hidden lg:block overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
                                                <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Full Name
                                                </th>
                                                <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Roll Number
                                                </th>
                                                <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Email Address
                                                </th>
                                                <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Course
                                                </th>
                                                <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Semester
                                                </th>
                                                <th className="p-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Registered
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                            {paginatedStudents.map((student) => (
                                                <tr
                                                    key={student._id}
                                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                                                >
                                                    <td className="p-3.5">
                                                        <div className="font-medium text-sm text-slate-900 dark:text-slate-100">
                                                            {student.name || "—"}
                                                        </div>
                                                        {student.role !== "student" && (
                                                            <span className="inline-block mt-0.5 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#6d5bd0]/12 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd]">
                                                                {getRoleBadgeLabel(
                                                                    student.role
                                                                )}
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="p-3.5 text-sm text-slate-700 dark:text-slate-300 font-mono">
                                                        {student.rollNo || "—"}
                                                    </td>
                                                    <td className="p-3.5 text-sm text-slate-600 dark:text-slate-400">
                                                        {student.email || "—"}
                                                    </td>
                                                    <td className="p-3.5 text-sm text-slate-700 dark:text-slate-300">
                                                        {student.course || "—"}
                                                    </td>
                                                    <td className="p-3.5 text-sm text-slate-700 dark:text-slate-300">
                                                        {student.semester || "—"}
                                                    </td>
                                                    <td className="p-3.5 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                                        {formatDate(
                                                            student.createdAt
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile Cards */}
                                <div className="space-y-3 lg:hidden">
                                    {paginatedStudents.map((student) => (
                                        <div
                                            key={student._id}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                                                        {student.name || "—"}
                                                    </h3>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                                        {student.email || "—"}
                                                    </p>
                                                </div>
                                                {student.role !== "student" && (
                                                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#6d5bd0]/12 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd] shrink-0">
                                                        {getRoleBadgeLabel(
                                                            student.role
                                                        )}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 pt-1">
                                                <span>
                                                    Roll: {student.rollNo || "—"}
                                                </span>
                                                <span>
                                                    Sem: {student.semester || "—"}
                                                </span>
                                                <span className="truncate">
                                                    Course: {student.course || "—"}
                                                </span>
                                                <span>
                                                    Joined:{" "}
                                                    {formatDate(
                                                        student.createdAt
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {filteredStudents.length > PAGE_SIZE && (
                                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                                        <span>
                                            Showing{" "}
                                            {(currentPage - 1) * PAGE_SIZE + 1}–
                                            {Math.min(
                                                currentPage * PAGE_SIZE,
                                                filteredStudents.length
                                            )}{" "}
                                            of {filteredStudents.length} students
                                        </span>
                                        <div className="inline-flex items-center gap-2">
                                            <button
                                                type="button"
                                                disabled={currentPage <= 1}
                                                onClick={() =>
                                                    setPage((p) =>
                                                        Math.max(1, p - 1)
                                                    )
                                                }
                                                className="btn-secondary px-3 py-1.5 min-h-[34px] text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <ChevronLeft className="w-3.5 h-3.5" />
                                                Prev
                                            </button>
                                            <span>
                                                Page {currentPage} of{" "}
                                                {totalPages}
                                            </span>
                                            <button
                                                type="button"
                                                disabled={
                                                    currentPage >= totalPages
                                                }
                                                onClick={() =>
                                                    setPage((p) =>
                                                        Math.min(
                                                            totalPages,
                                                            p + 1
                                                        )
                                                    )
                                                }
                                                className="btn-secondary px-3 py-1.5 min-h-[34px] text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Next
                                                <ChevronRight className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}
            </section>
        </div>
    );
};

export default TotalStudents;
