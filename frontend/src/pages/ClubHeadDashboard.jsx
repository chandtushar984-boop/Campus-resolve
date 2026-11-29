import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Building2,
    CalendarRange,
    ClipboardList,
    Clock,
    Megaphone,
    Star,
    Users,
} from "lucide-react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const ClubHeadDashboard = () => {
    const { user } = useContext(AuthContext);
    const clubId = user?.managedClub?._id || user?.managedClub || "";

    const [analytics, setAnalytics] = useState(null);
    const [announcementsCount, setAnnouncementsCount] = useState(0);
    const [isLoading, setIsLoading] = useState(Boolean(clubId));

    useEffect(() => {
        if (!clubId) {
            setIsLoading(false);
            return;
        }
        let isMounted = true;
        Promise.allSettled([
            api.get("/analytics/club-head"),
            api.get(`/clubs/${clubId}/announcements`),
        ])
            .then(([analyticsRes, annRes]) => {
                if (!isMounted) return;
                if (analyticsRes.status === "fulfilled") {
                    setAnalytics(analyticsRes.value.data.analytics || null);
                }
                if (annRes.status === "fulfilled") {
                    setAnnouncementsCount(
                        (annRes.value.data.announcements || []).length
                    );
                }
            })
            .finally(() => {
                if (isMounted) setIsLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [clubId]);

    const club = analytics?.club || null;
    const eventStats = analytics?.eventStats || [];
    const clubRating = analytics?.clubRating || { averageRating: null, reviewCount: 0 };

    const clubStats = [
        {
            label: "Club Members",
            value: isLoading ? "—" : analytics?.memberCount ?? 0,
            hint: club ? club.name : "No club assigned",
            icon: Users,
            to: "/club-head/my-club",
        },
        {
            label: "Total Events",
            value: isLoading ? "—" : analytics?.totalEvents ?? 0,
            hint: `${analytics?.upcomingEvents ?? 0} upcoming`,
            icon: CalendarRange,
            to: "/club-head/events",
        },
        {
            label: "Pending Approvals",
            value: isLoading ? "—" : analytics?.pendingApprovalEvents ?? 0,
            hint: "Awaiting faculty review",
            icon: Clock,
            to: "/club-head/events",
        },
        {
            label: "Event Registrations",
            value: isLoading ? "—" : analytics?.totalRegistrations ?? 0,
            hint: `${analytics?.totalAttended ?? 0} attended · ${analytics?.totalCapacity ?? 0} seats`,
            icon: ClipboardList,
            to: "/club-head/registrations",
        },
    ];

    return (
        <div className="page-wrapper space-y-6">
            {/* Header */}
            <section className="card p-6 sm:p-8 bg-slate-900 dark:bg-[#121212] border border-slate-800 dark:border-[#292929] text-white shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1">
                            Club Head Dashboard
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight truncate">
                            Welcome, {user?.name || "Club Coordinator"}
                        </h1>
                        <p className="text-sm text-slate-300 dark:text-[#b3b3b3] mt-1.5">
                            {club
                                ? `Managing ${club.name} (${club.category})`
                                : "Manage your club profile, coordinate events, and post announcements."}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                            to="/club-head/my-club"
                            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors no-underline shadow-xs"
                        >
                            <Building2 className="w-4 h-4" />
                            My Club
                        </Link>
                        <Link
                            to="/club-head/events"
<<<<<<< HEAD
                            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-white/10 dark:bg-[#1f1f1f] text-white border border-white/20 dark:border-[#333333] font-semibold text-sm hover:bg-white/15 dark:hover:bg-[#282828] transition-colors no-underline"
=======
                            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-indigo-500/40 text-white border border-indigo-300/40 font-semibold text-sm hover:bg-indigo-500/60 transition-colors no-underline"
>>>>>>> origin/main
                        >
                            <CalendarRange className="w-4 h-4" />
                            Manage Events
                        </Link>
                    </div>
                </div>
            </section>

            {/* Club Statistics */}
            <section aria-label="Club statistics">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {clubStats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <Link
                                key={stat.label}
                                to={stat.to}
                                className="card p-5 hover:border-sky-300 dark:hover:border-sky-700/60 transition-colors no-underline block"
                            >
                                <div className="flex items-center justify-between gap-3 mb-3">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#858585]">
                                        {stat.label}
                                    </span>
                                    <span className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                                        <Icon className="w-4 h-4" />
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {stat.value}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-[#858585] mt-1 truncate">
                                    {stat.hint}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Club & Event Management Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <section className="card p-6 flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5">
                            <Building2 className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                                Club Overview
                            </h2>
                        </div>
                        <Link
                            to="/club-head/my-club"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline no-underline"
                        >
                            Open My Club
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                    {club ? (
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold shrink-0">
                                    {club.name?.charAt(0)?.toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm truncate">
                                        {club.name}
                                    </h3>
<<<<<<< HEAD
                                    <p className="text-xs text-slate-500 dark:text-[#858585]">
=======
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
>>>>>>> origin/main
                                        {club.category} · {analytics?.memberCount ?? 0} members · {announcementsCount} announcements
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-[#b3b3b3] line-clamp-3">
                                {club.description}
                            </p>
                            {clubRating.reviewCount > 0 && (
                                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 rounded-full">
                                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                                    Club Rating: {clubRating.averageRating} / 5 ({clubRating.reviewCount}{" "}
                                    {clubRating.reviewCount === 1 ? "review" : "reviews"})
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-lg bg-slate-50 dark:bg-[#121212] border border-dashed border-slate-200 dark:border-[#292929]">
                            <Building2 className="w-8 h-8 text-slate-400 dark:text-[#858585] mb-2.5" />
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                No club assigned yet
                            </p>
                            <p className="text-xs text-slate-500 dark:text-[#858585] mt-1 max-w-xs">
                                Ask a Faculty coordinator to assign you as Club Head of a club.
                            </p>
                        </div>
                    )}
                </section>

                <section className="card p-6 flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5">
                            <CalendarRange className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                                Event Registrations &amp; Ratings
                            </h2>
                        </div>
                        <Link
                            to="/club-head/events"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline no-underline"
                        >
                            View Events
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                    {eventStats.length === 0 ? (
<<<<<<< HEAD
                        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-lg bg-slate-50 dark:bg-[#121212] border border-dashed border-slate-200 dark:border-[#292929]">
                            <CalendarRange className="w-8 h-8 text-slate-400 dark:text-[#858585] mb-2.5" />
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                No club events created yet
                            </p>
                            <p className="text-xs text-slate-500 dark:text-[#858585] mt-1 max-w-xs">
=======
                        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700">
                            <CalendarRange className="w-8 h-8 text-slate-400 dark:text-slate-500 mb-2.5" />
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                No club events created yet
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
>>>>>>> origin/main
                                Submitted event proposals, registration counts, and ratings will appear here.
                            </p>
                        </div>
                    ) : (
<<<<<<< HEAD
                        <div className="divide-y divide-slate-100 dark:divide-[#242424] border border-slate-100 dark:border-[#242424] rounded-lg overflow-hidden">
=======
                        <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-lg overflow-hidden">
>>>>>>> origin/main
                            {eventStats.slice(0, 4).map((ev) => (
                                <Link
                                    key={ev._id}
                                    to={`/events/${ev._id}`}
<<<<<<< HEAD
                                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-[#1c1c1c] transition-colors no-underline"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                                            {ev.title}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-[#858585]">
=======
                                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors no-underline"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                                            {ev.title}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
>>>>>>> origin/main
                                            {ev.approvalStatus} · {ev.registeredCount} / {ev.seatCapacity} seats
                                        </p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        {ev.reviewCount > 0 ? (
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                                                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                                                {ev.averageRating} ({ev.reviewCount})
                                            </span>
                                        ) : (
<<<<<<< HEAD
                                            <span className="text-xs text-slate-400 dark:text-[#858585]">No reviews</span>
=======
                                            <span className="text-xs text-slate-400">No reviews</span>
>>>>>>> origin/main
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {/* Quick Links */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                    to="/club-head/registrations"
                    className="card p-5 flex items-center justify-between gap-4 hover:border-sky-300 dark:hover:border-sky-700/60 transition-colors no-underline"
                >
                    <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                            <ClipboardList className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                                Event Registrations &amp; CSV Export
                            </h3>
<<<<<<< HEAD
                            <p className="text-xs text-slate-500 dark:text-[#858585] truncate">
=======
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
>>>>>>> origin/main
                                Verify QR tickets, mark attendance, and export CSV
                            </p>
                        </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 dark:text-[#858585] shrink-0" />
                </Link>

                <Link
                    to="/club-head/announcements"
                    className="card p-5 flex items-center justify-between gap-4 hover:border-sky-300 dark:hover:border-sky-700/60 transition-colors no-underline"
                >
                    <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                            <Megaphone className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                                Club Announcements
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-[#858585] truncate">
                                Share updates with club members
                            </p>
                        </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 dark:text-[#858585] shrink-0" />
                </Link>
            </section>
        </div>
    );
};

export default ClubHeadDashboard;
