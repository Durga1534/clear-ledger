import { env } from "@/config/env";

export async function GET() {
    return Response.json(
    {
        status: "ok",
        service: "clearledger-api",
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
    },

    {
        status: 200,
        headers: {
            "Cache-Control": "no-store",
        },
    },
  );
}