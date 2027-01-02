import { checkDatabaseConnection } from "@/server/database/health-check";

export async function GET() {
    const isDatabaseConnected = await checkDatabaseConnection();

    if(!isDatabaseConnected) {
        return Response.json(
            {
                status: "error",
                message: "Service depedencies are unavailable",
            },
            {
                status: 503,
                headers: {
                    "Cache-Control": "no-store",
                },
            },
        );
    }

    return Response.json(
        {
            status: "ok",
            dependencies: {
                database: "connected",
            },
        },
        {
            status: 200,
            headers: {
                "Cache-Control": "no-store",
            },
        },
    );
}