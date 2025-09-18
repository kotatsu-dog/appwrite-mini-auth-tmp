"use server";

import { cookies } from "next/headers";
import { Client } from "node-appwrite";
import { env } from "process";

/**
 * Appwriteの管理者クライアントを作成します。
 * 環境変数からエンドポイント、プロジェクトID、APIキーを取得し、
 * それらを使用して新しいClientインスタンスを初期化します。
 * 
 * @returns {Client} 初期化されたAppwrite管理者クライアント
 * @throws {Error} クライアントの作成に失敗した場合
 */
export async function createAdminClient() {
    const endpoint = env.APPWRITE_ENDPOINT;
    const projectId = env.APPWRITE_PROJECT_ID;
    const apiKey = env.APPWRITE_API_KEY;
    if (!endpoint) throw new Error('Missing env variable: APPWRITE_ENDPOINT at admin client');
    if (!projectId) throw new Error('Missing env variable: APPWRITE_PROJECT_ID at admin client');
    if (!apiKey) throw new Error('Missing env variable: APPWRITE_API_KEY at admin client');

    const adminClient = new Client()
        .setEndpoint(endpoint)
        .setProject(projectId)
        .setKey(apiKey);

    if (!adminClient) throw new Error('Failed to create Appwrite admin client.');

    return adminClient;
}

/**
 * Appwriteのセッションクライアントを作成します。
 * 
 * 環境変数からエンドポイントとプロジェクトIDを取得し、クライアントを初期化します。
 * セッション情報はクッキーから取得し、クライアントに設定します。
 * 
 * @throws セッションクライアントの作成に失敗した場合、またはセッションクッキーの取得に失敗した場合はエラーを投げます。
 * @returns 初期化されたAppwriteのセッションクライアントを返します。
 */
export async function createSessionClient() {
    const endpoint = env.APPWRITE_ENDPOINT;
    const projectId = env.APPWRITE_PROJECT_ID;
    if (!endpoint) throw new Error('Missing env variable: APPWRITE_ENDPOINT at session client');
    if (!projectId) throw new Error('Missing env variable: APPWRITE_PROJECT_ID at session client');

    const sessionClient = new Client()
        .setEndpoint(endpoint)
        .setProject(projectId);

    const session = (await cookies()).get('a_session_' + projectId);
    if (!session || !session.value) {
        throw new Error('Failed to retrieve session cookie.');
    }

    sessionClient.setSession(session.value);

    return sessionClient;
}