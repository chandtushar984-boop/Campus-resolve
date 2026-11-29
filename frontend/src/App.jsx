import { useContext, useEffect } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import ClubHeadDashboard from "./pages/ClubHeadDashboard.jsx";
import FacultyDashboard from "./pages/FacultyDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ClubsDirectory from "./pages/ClubsDirectory.jsx";
import ClubDetails from "./pages/ClubDetails.jsx";
import MyClubs from "./pages/MyClubs.jsx";
import ClubAnnouncements from "./pages/ClubAnnouncements.jsx";
import ExploreEvents from "./pages/ExploreEvents.jsx";
import EventDetails from "./pages/EventDetails.jsx";
import ManageEvents from "./pages/ManageEvents.jsx";
import EventApprovals from "./pages/EventApprovals.jsx";
import MyTickets from "./pages/MyTickets.jsx";
import EventRegistrations from "./pages/EventRegistrations.jsx";
import FacultyAnalytics from "./pages/FacultyAnalytics.jsx";
import TotalStudents from "./pages/TotalStudents.jsx";
import CreateIssue from "./pages/CreateIssue.jsx";
import MyIssues from "./pages/MyIssues.jsx";
import IssueDetails from "./pages/IssueDetails.jsx";
import ManageIssue from "./pages/ManageIssue.jsx";
import Profile from "./pages/Profile.jsx";
import NotFound from "./pages/NotFound.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AppShell from "./components/AppShell.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import AuthSplitLayout from "./components/AuthSplitLayout.jsx";

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const targetId = hash.slice(1);
            let attempts = 0;
            const tryScroll = () => {
                const el = document.getElementById(targetId);
                if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                    return;
                }
                if (attempts < 10) {
                    attempts += 1;
                    requestAnimationFrame(tryScroll);
                }
            };
            requestAnimationFrame(tryScroll);
            return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname, hash]);

    return null;
};

const PublicLayout = ({ children }) => (
    <div className="min-h-screen flex flex-col bg-[#F3F1ED] dark:bg-[#0e0f14] text-[#1F1F23] dark:text-zinc-100">
        <Navbar />
        <main className="flex-1 pt-16 min-w-0">{children}</main>
        <Footer />
    </div>
);

const ProtectedShell = ({ allowedRole, allowedRoles, showFooter = false, children }) => (
    <ProtectedRoute allowedRole={allowedRole} allowedRoles={allowedRoles}>
        <AppShell showFooter={showFooter}>{children}</AppShell>
    </ProtectedRoute>
);

const AdaptiveShell = ({ children }) => {
    const { user, token } = useContext(AuthContext);
    if (token && user) {
        return <AppShell>{children}</AppShell>;
    }
    return <PublicLayout>{children}</PublicLayout>;
};

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                {/* Public & Auth Routes */}
                <Route element={<AuthSplitLayout />}>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>
                <Route
                    path="/get-started"
                    element={<Navigate to="/login" replace />}
                />
                <Route
                    path="/clubs"
                    element={
                        <PublicLayout>
                            <ClubsDirectory />
                        </PublicLayout>
                    }
                />
                <Route
                    path="/clubs/:id"
                    element={
                        <PublicLayout>
                            <ClubDetails />
                        </PublicLayout>
                    }
                />
                <Route
                    path="/events"
                    element={
                        <PublicLayout>
                            <ExploreEvents />
                        </PublicLayout>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedShell>
                            <Profile />
                        </ProtectedShell>
                    }
                />

                {/* Student Routes */}
                <Route
                    path="/student/dashboard"
                    element={
                        <ProtectedShell allowedRole="student" showFooter>
                            <StudentDashboard />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/events"
                    element={
                        <ProtectedShell allowedRole="student">
                            <ExploreEvents />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/events/:id"
                    element={
                        <AdaptiveShell>
                            <EventDetails />
                        </AdaptiveShell>
                    }
                />
                <Route
                    path="/student/clubs"
                    element={
                        <ProtectedShell allowedRole="student">
                            <ClubsDirectory />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/clubs/:id"
                    element={
                        <ProtectedShell allowedRole="student">
                            <ClubDetails />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/my-clubs"
                    element={
                        <ProtectedShell allowedRole="student">
                            <MyClubs />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/my-tickets"
                    element={
                        <ProtectedShell allowedRole="student">
                            <MyTickets />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/create-issue"
                    element={
                        <ProtectedShell allowedRole="student">
                            <CreateIssue />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/issues/new"
                    element={
                        <ProtectedShell allowedRole="student">
                            <Navigate to="/student/create-issue" replace />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/my-issues"
                    element={
                        <ProtectedShell allowedRole="student">
                            <MyIssues />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/student/issue/:id"
                    element={
                        <ProtectedShell allowedRole="student">
                            <IssueDetails />
                        </ProtectedShell>
                    }
                />

                {/* Club Head & Co-Head Routes */}
                <Route
                    path="/club-head/dashboard"
                    element={
                        <ProtectedShell allowedRoles={["club_head", "co_head"]} showFooter>
                            <ClubHeadDashboard />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/club-head/my-club"
                    element={
                        <ProtectedShell allowedRoles={["club_head", "co_head"]}>
                            <ClubDetails />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/club-head/events"
                    element={
                        <ProtectedShell allowedRoles={["club_head", "co_head"]}>
                            <ManageEvents />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/club-head/registrations"
                    element={
                        <ProtectedShell allowedRoles={["club_head", "co_head"]}>
                            <EventRegistrations />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/club-head/announcements"
                    element={
                        <ProtectedShell allowedRoles={["club_head", "co_head"]}>
                            <ClubAnnouncements />
                        </ProtectedShell>
                    }
                />

                {/* Faculty & Admin Routes */}
                <Route
                    path="/faculty/dashboard"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]} showFooter>
                            <FacultyDashboard />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/approvals"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <EventApprovals />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/clubs"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <ClubsDirectory />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/clubs/:id"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <ClubDetails />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/events"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <ExploreEvents />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/registrations"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <EventRegistrations />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/analytics"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <FacultyAnalytics />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/faculty/students"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <TotalStudents />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]} showFooter>
                            <AdminDashboard />
                        </ProtectedShell>
                    }
                />
                <Route
                    path="/admin/issue/:id"
                    element={
                        <ProtectedShell allowedRoles={["faculty", "admin"]}>
                            <ManageIssue />
                        </ProtectedShell>
                    }
                />

                <Route
                    path="*"
                    element={
                        <PublicLayout>
                            <NotFound />
                        </PublicLayout>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
