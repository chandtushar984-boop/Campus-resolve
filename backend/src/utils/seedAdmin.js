import bcrypt from "bcrypt";
import User from "../models/user.model.js";

/**
 * Ensures the configured Admin account exists in the database on startup.
 * Reads credentials from environment variables and never hardcodes a password.
 */
export const ensureAdminAccount = async () => {
    const rawEmail = process.env.ADMIN_EMAIL;
    const rawPassword = process.env.ADMIN_PASSWORD;

    if (!rawEmail || !rawPassword) {
        console.warn(
            "Admin seed skipped: ADMIN_EMAIL or ADMIN_PASSWORD is not configured."
        );
        return { status: "skipped" };
    }

    const email = String(rawEmail).trim().toLowerCase();
    const name = String(process.env.ADMIN_NAME || "Admin").trim();
    const rollNo = String(process.env.ADMIN_ROLL_NO || "ADMIN001").trim();

    try {
        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log(`Admin account already exists (${email}).`);
            return { status: "exists", user: existingAdmin };
        }

        const hashedPassword = await bcrypt.hash(String(rawPassword), 10);

        const createdAdmin = await User.create({
            name,
            email,
            password: hashedPassword,
            rollNo,
            course: "Administration",
            semester: "N/A",
            role: "admin",
            isDemo: false,
        });

        console.log(`Admin account created (${email}).`);
        return { status: "created", user: createdAdmin };
    } catch (error) {
        if (error?.code === 11000) {
            console.log(`Admin account already exists (${email}).`);
            return { status: "exists" };
        }
        console.error("Admin seeding failed:", error.message);
        return { status: "error", error };
    }
};
