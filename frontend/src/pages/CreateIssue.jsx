import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import api from "../services/api";
import { Toast } from "../utils/toast";

const categories = [
    "Attendance",
    "Fine",
    "Result",
    "Network",
    "Portal",
    "Infrastructure",
    "Other",
];

const CreateIssue = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
    });
    const [fieldErrors, setFieldErrors] = useState({});
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFieldErrors((prev) => ({ ...prev, [name]: "" }));
        setError("");
    };

    const validate = () => {
        const errors = {};
        const trimmedTitle = formData.title.trim();
        const trimmedDescription = formData.description.trim();

        if (!trimmedTitle) {
            errors.title = "Issue title is required.";
        } else if (trimmedTitle.length < 5) {
            errors.title = "Title must be at least 5 characters.";
        }

        if (!formData.category) {
            errors.category = "Please select an issue category.";
        }

        if (!trimmedDescription) {
            errors.description = "Description is required.";
        } else if (trimmedDescription.length < 10) {
            errors.description =
                "Please provide at least 10 characters describing the issue.";
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isLoading) return;

        if (!validate()) {
            setError("Please fix the highlighted fields before submitting.");
            return;
        }

        const trimmedTitle = formData.title.trim();
        const trimmedDescription = formData.description.trim();

        setIsLoading(true);
        try {
            const response = await api.post("/issues", {
                title: trimmedTitle,
                category: formData.category,
                description: trimmedDescription,
            });
            Toast.fire({
                icon: "success",
                title: response.data.message || "Issue reported successfully.",
            });
            navigate("/student/my-issues");
        } catch (err) {
            const message =
                err.response?.data?.message || "Failed to create issue.";

            setError(message);

            Toast.fire({
                icon: "error",
                title: message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-wrapper max-w-2xl">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    aria-label="Go back"
                    className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
                >
                    <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                    <h1 className="page-title">Report an Issue</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
                        Describe your problem and track its resolution in My Issues
                    </p>
                </div>
            </div>

            <div className="card p-6 sm:p-8">
                {error && (
                    <div
                        role="alert"
                        className="mb-6 px-4 py-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-lg flex items-center gap-2"
                    >
                        <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400 shrink-0" />
                        <p className="text-red-600 dark:text-red-300 text-sm">
                            {error}
                        </p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div>
                        <label htmlFor="issue-title" className="form-label">
                            Issue Title
                        </label>
                        <input
                            id="issue-title"
                            type="text"
                            name="title"
                            placeholder="e.g. Attendance not updated for Oct 15"
                            value={formData.title}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="form-input"
                            required
                        />
                        {fieldErrors.title && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {fieldErrors.title}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="issue-category" className="form-label">
                            Category
                        </label>
                        <select
                            id="issue-category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="form-input"
                            required
                        >
                            <option value="">Select a category</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                        {fieldErrors.category && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {fieldErrors.category}
                            </p>
                        )}
                    </div>

                    <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                            <label
                                htmlFor="issue-description"
                                className="form-label mb-0"
                            >
                                Description
                            </label>
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                                {formData.description.trim().length} chars
                            </span>
                        </div>
                        <textarea
                            id="issue-description"
                            name="description"
                            placeholder="Explain your issue in detail — what happened, when, and any relevant details..."
                            value={formData.description}
                            onChange={handleChange}
                            disabled={isLoading}
                            className="form-input resize-y min-h-[120px]"
                            rows={5}
                            required
                        />
                        {fieldErrors.description && (
                            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {fieldErrors.description}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            disabled={isLoading}
                            className="btn-ghost flex-1 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary flex-1 py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                "Submit Issue"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateIssue;
