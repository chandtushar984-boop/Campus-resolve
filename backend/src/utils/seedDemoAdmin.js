import bcrypt from "bcrypt";
import User from "../models/user.model.js";

/**
 * Ensures a separate Demo Admin account exists in the database on startup.
 * Reuses any existing demo admin/faculty account and never modifies the real Admin.
 */
export const ensureDemoAdminAccount = async () => {
    const realAdminEmail = process.env.ADMIN_EMAIL
        ? String(process.env.ADMIN_EMAIL).trim().toLowerCase()
        : "";
    const configuredEmail = String(
        process.env.DEMO_ADMIN_EMAIL || "admin.demo@krmu.edu.in"
    )
        .trim()
        .toLowerCase();
    const email =
        realAdminEmail && configuredEmail === realAdminEmail
            ? "admin.demo@krmu.edu.in"
            : configuredEmail;

    const rollNo = String(
        process.env.DEMO_ADMIN_ROLL_NO || "DEMOADMIN01"
    ).trim();
    const name = String(process.env.DEMO_ADMIN_NAME || "Demo Admin").trim();
    const rawPassword = process.env.DEMO_ADMIN_PASSWORD || "DemoAdmin@123";

    try {
        const existingDemoAdmin = await User.findOne({
            $or: [{ role: { $in: ["admin", "faculty"] }, isDemo: true }, { email }],
        });

        if (existingDemoAdmin) {
            console.log(
                `Demo Admin account already exists (${existingDemoAdmin.email}).`
            );
            return { status: "exists", user: existingDemoAdmin };
        }

        const hashedPassword = await bcrypt.hash(String(rawPassword), 10);

        const createdDemoAdmin = await User.create({
            name,
            email,
            password: hashedPassword,
            rollNo,
            course: "Administration (Demo)",
            semester: "N/A",
            role: "admin",
            managedClub: null,
            isDemo: true,
        });

        console.log(`Demo Admin account created (${email}).`);
        return { status: "created", user: createdDemoAdmin };
    } catch (error) {
        if (error?.code === 11000) {
            console.log(`Demo Admin account already exists (${email}).`);
            return { status: "exists" };
        }
        console.error("Demo Admin initialization failed:", error.message);
        return { status: "error", error };
    }
};
