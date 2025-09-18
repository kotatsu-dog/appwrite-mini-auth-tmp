import { createAdminClient } from "@/lib/appwrite";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import { Account } from "node-appwrite";
import { env } from "process";

export async function GET(req: NextRequest) {
    const searchParams = Promise.resolve(req.nextUrl.searchParams);
    const userId = (await searchParams).get("userId");
    const secret = (await searchParams).get("secret");
    const projectId = env.APPWRITE_PROJECT_ID;
    if (!projectId) throw new Error('Missing env variable: APPWRITE_PROJECT_ID');

    if (!userId || !secret) {
        return redirect("/signin");
    }

    const adminClient = await createAdminClient();
    const account = new Account(adminClient);
    const session = await account.createSession(userId, secret);

    (await cookies()).set("a_session_" + projectId, session.secret, {
        path: "/",
        httpOnly: true,
        sameSite: "strict",
        secure: true
    });
    const origin = env.SITE_URL || "";

    return redirect(`${origin}`)
}