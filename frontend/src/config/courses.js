export const COURSE_OPTIONS = [
    "B.Tech CSE",
    "B.Tech CSE Full Stack",
    "B.Tech AI/ML",
    "B.Tech UI/UX",
    "B.Tech CSE (Data Science)",
    "B.Tech CSE (Cloud Computing)",
    "B.Tech CSE (Cyber Security)",
    "B.Tech ECE",
    "B.Tech Mechanical Engineering",
    "B.Tech Civil Engineering",
    "B.Tech Electrical Engineering",
    "B.Tech Biotechnology",
    "BCA",
    "B.Sc",
    "BBA",
    "B.Com",
    "BA",
    "B.Pharm",
    "B.Des",
    "MBA",
    "MCA",
    "M.Tech",
    "Other",
];

const COURSE_ALIASES = {
    "B.Tech Cyber Security": "B.Tech CSE (Cyber Security)",
};

export const normalizeCourseName = (course) => {
    if (!course) return "";
    const trimmed = String(course).trim();
    return COURSE_ALIASES[trimmed] || trimmed;
};
