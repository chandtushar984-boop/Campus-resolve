import bcrypt from "bcrypt";
import User from "../models/user.model.js";

/**
 * Ensures the Demo Student account exists in the database on startup.
 * Reuses the same demo student configuration as seedDemoData.js without
 * creating duplicates or touching Admin accounts.
 */
export const ensureDemoStudentAccount = async () => {
    const email = String(
        process.env.DEMO_STUDENT_EMAIL || "2301010099@krmu.edu.in"
    )
        .trim()
        .toLowerCase();
    const rollNo = String(
        process.env.DEMO_STUDENT_ROLL_NO || "2301010099"
    ).trim();
    const name = String(process.env.DEMO_STUDENT_NAME || "Aarav Mehta").trim();
    const rawPassword = process.env.DEMO_STUDENT_PASSWORD || "DemoStudent@123";

    try {
        const existingDemoStudent = await User.findOne({
            $or: [{ role: "student", isDemo: true }, { email }],
        });

        if (existingDemoStudent) {
            console.log(`Demo Student account already exists (${existingDemoStudent.email}).`);
            return { status: "exists", user: existingDemoStudent };
        }

        const hashedPassword = await bcrypt.hash(String(rawPassword), 10);

        const createdDemoStudent = await User.create({
            name,
            email,
            password: hashedPassword,
            rollNo,
            course: "B.Tech CSE",
            semester: "5th",
            role: "student",
            managedClub: null,
            isDemo: true,
        });

        console.log(`Demo Student account created (${email}).`);
        return { status: "created", user: createdDemoStudent };
    } catch (error) {
        if (error?.code === 11000) {
            console.log(`Demo Student account already exists (${email}).`);
            return { status: "exists" };
        }
        console.error("Demo Student initialization failed:", error.message);
        return { status: "error", error };
    }
};
