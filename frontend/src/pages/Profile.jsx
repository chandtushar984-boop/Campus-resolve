import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { getDashboardPath, getRoleLabel } from "../config/navigation";
import { normalizeCourseName } from "../config/courses";

const Profile = () => {
    const navigate = useNavigate();
    const { user, refreshUser } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        refreshUser()
            .catch(() => {
                // Keep existing authenticated user data if refresh fails
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [refreshUser]);

    const roleLabel = getRoleLabel(user?.role);
    const dashboardPath = getDashboardPath(user?.role);

    const profileFields = [
        { label: "Full Name", value: user?.name || "Not specified" },
        { label: "Email Address", value: user?.email || "Not specified" },
        { label: "Roll Number", value: user?.rollNo || "Not specified" },
        {
            label: "Course / Degree",
            value: normalizeCourseName(user?.course) || "Not specified",
        },
        { label: "Department", value: user?.department || "Not specified" },
        { label: "Current Semester", value: user?.semester || "Not specified" },
        { label: "University", value: user?.university || "Not specified" },
        ...(user?.managedClub?.name
            ? [{ label: "Managed Club", value: user.managedClub.name }]
            : []),
    ];

    return (
        <div className="page-wrapper max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
                <button
                    type="button"
                    onClick={() => navigate(dashboardPath)}
                    aria-label="Back to dashboard"
                    className="w-9 h-9 rounded-lg border border-[#DCD7CE] dark:border-[#2c3040] bg-[#FAF9F6] dark:bg-[#1a1d28] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#EAE7E1] dark:hover:bg-[#222636] transition-colors cursor-pointer shrink-0"
                >
                    <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                    <h1 className="page-title">My Profile</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
                        Your CampusResolve account and academic details
                    </p>
                </div>
            </div>

            <div className="card p-6 sm:p-8 space-y-6">
                {/* Profile Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCD7CE] dark:border-[#2c3040]">
                    <div className="flex items-center gap-4 min-w-0">
                        <div className="w-14 h-14 rounded-full bg-[#6d5bd0] text-white flex items-center justify-center text-xl font-bold shrink-0">
                            {user?.name?.charAt(0)?.toUpperCase() || (
                                <User className="w-6 h-6" />
                            )}
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
                                {user?.name || "User"}
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                                {user?.email || "No email on file"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6d5bd0]/12 dark:bg-[#6d5bd0]/20 text-[#5b48c4] dark:text-[#c4b5fd]">
                            {roleLabel}
                        </span>
                        {loading && (
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                                Syncing...
                            </span>
                        )}
                    </div>
                </div>

                {/* Account Details */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                    {profileFields.map((field) => (
                        <div
                            key={field.label}
                            className="p-3.5 rounded-xl bg-[#F3F1ED]/70 dark:bg-[#141722] border border-[#DCD7CE]/70 dark:border-[#2a2e3d] min-w-0"
                        >
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {field.label}
                            </dt>
                            <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1 break-words">
                                {field.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
};

export default Profile;
