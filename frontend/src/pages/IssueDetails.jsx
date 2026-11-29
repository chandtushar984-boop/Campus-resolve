import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../services/api";
import Loader from "../components/Loader";
import { Toast } from "../utils/toast";

const categories = ["Attendance", "Fine", "Result", "Network", "Portal", "Infrastructure", "Other"];

const getStatusColor = (status) => {
    switch (status) {
        case "Open": return "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
        case "In Progress": return "bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300";
        case "Resolved": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300";
        case "Rejected": return "bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300";
        default: return "bg-slate-100 text-slate-800 dark:bg-[#222222] dark:text-[#b3b3b3]";
    }
};

const IssueDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [issue, setIssue] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api.get(`/issues/${id}`)
            .then((res) => setIssue(res.data.issue))
            .catch((err) => setError(err.response?.data?.message || "Failed to load issue."))
            .finally(() => setIsLoading(false));
    }, [id]);

    const handleChange = (e) => setIssue({ ...issue, [e.target.name]: e.target.value });

    const handleUpdate = async () => {
        try {
            const response = await api.put(`/issues/${id}`, {
                title: issue.title,
                description: issue.description,
                category: issue.category,
            });
            Toast.fire({
                icon: "success",
                title: response.data.message || "Issue updated successfully."
            });
            navigate("/student/my-issues");
        } catch (err) {
            Toast.fire({
                icon: "error",
                title: err.response?.data?.message || "Failed to update issue."
            });
        }
    };

    const handleDelete = async () => {
        const result = await Swal.fire({
            title: "Delete this issue?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, delete it"
        });

        if (!result.isConfirmed) return;

        try {
            const response = await api.delete(`/issues/${id}`);
            Toast.fire({
                icon: "success",
                title: response.data.message || "Issue deleted successfully."
            });
            navigate("/student/my-issues");
        } catch (err) {
            Toast.fire({
                icon: "error",
                title: err.response?.data?.message || "Failed to delete issue."
            });
        }
    };

    if (isLoading) return <Loader />;
    
    if (error) return (
        <div className="page-wrapper max-w-2xl">
            <div className="card p-8 text-center text-red-500">{error}</div>
        </div>
    );

    const isOpen = issue?.status === "Open";

    return (
        <div className="page-wrapper max-w-2xl">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8 flex-wrap">
                <button 
                    onClick={() => navigate(-1)} 
                    className="w-9 h-9 rounded-lg border border-slate-200 dark:border-[#292929] bg-white dark:bg-[#181818] flex items-center justify-center hover:bg-slate-50 dark:hover:bg-[#222222] transition-colors shrink-0"
                >
                    <svg className="w-4 h-4 text-slate-600 dark:text-[#b3b3b3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <div className="flex items-center gap-3">
                    <h1 className="page-title">Issue Details</h1>
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${getStatusColor(issue.status)}`}>
                        {issue.status}
                    </span>
                </div>
            </div>

            <div className="card p-7 sm:p-8 space-y-6">
                <div>
                    <label className="form-label">Issue Title</label>
                    <input 
                        type="text" 
                        name="title" 
                        value={issue.title}
                        onChange={handleChange} 
                        className="form-input" 
                        disabled={!isOpen} 
                    />
                </div>

                <div>
                    <label className="form-label">Category</label>
                    <select 
                        name="category" 
                        value={issue.category}
                        onChange={handleChange} 
                        className="form-input" 
                        disabled={!isOpen}
                    >
                        {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="form-label">Description</label>
                    <textarea 
                        name="description" 
                        value={issue.description}
                        onChange={handleChange} 
                        className="form-input resize-none"
                        rows={5} 
                        disabled={!isOpen} 
                    />
                </div>

                {issue.adminRemark && (
                    <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl">
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wide mb-1">Admin Remark</p>
                        <p className="text-sm text-amber-800 dark:text-amber-200">{issue.adminRemark}</p>
                    </div>
                )}

                {issue.assignedDepartment && (
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-[#858585] font-medium">Assigned to:</span>
                        <span className="text-xs font-semibold text-slate-700 dark:text-white bg-slate-100 dark:bg-[#242424] px-2 py-0.5 rounded-full">
                            {issue.assignedDepartment}
                        </span>
                    </div>
                )}

                {isOpen ? (
                    <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-[#292929]">
                        <button onClick={handleDelete} className="btn-danger flex-1 py-3 text-sm">
                            Delete
                        </button>
                        <button onClick={handleUpdate} className="btn-primary flex-1 py-3 text-sm">
                            Save Changes
                        </button>
                    </div>
                ) : (
                    <div className="pt-4 border-t border-slate-100 dark:border-[#292929]">
                        <p className="text-sm text-slate-500 dark:text-[#858585] text-center">
                            This issue is <span className="font-semibold text-slate-700 dark:text-white">{issue.status}</span> — editing is locked.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default IssueDetails;