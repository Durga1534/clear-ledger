import "server-only";

import { sql } from "drizzle-orm";
import { db } from "./index"

export async function checkDatabaseConnection(): Promise<boolean> {
    try {
        await db.execute(sql`SELECT 1`);

        return true;
    } catch(error) {
        console.error("Database connectivity check failed:", error);

        return false;
    }
}