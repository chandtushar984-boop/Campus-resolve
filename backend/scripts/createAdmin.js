import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../src/database/db.js";
import { ensureAdminAccount } from "../src/utils/seedAdmin.js";

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();
        await ensureAdminAccount();
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.connection.close();
        console.log("Database connection closed.");
    }
};

createAdmin();
