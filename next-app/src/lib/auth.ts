"use server";

import { Account, OAuthProvider } from "node-appwrite";
import { createAdminClient, createSessionClient } from "./appwrite";
import { redirect } from "next/navigation";
import { env } from "process";

/**
 * ログインしているユーザー情報を取得します。
 * 
 * セッションクライアントを作成し、Account インスタンスを生成してユーザー情報を取得します。
 * ユーザーがログインしていない場合は、`null` を返します。
 * 
 * @returns ログインしているユーザー情報、または未ログインの場合は `null`
 */
export async function getLoggedInUser() {
    try {
        const sessionClient = await createSessionClient();
        const account = new Account(sessionClient);

        return account.get();
    } catch (error) {
        // Do not return anything when user is not logged in.
        return null;
    }
}

/**
 * Googleアカウントを使用したサインイン処理を開始します。
 * 
 * セッションクライアントを作成し、Google OAuth2認証のリダイレクトURLを生成します。
 * 認証フローの開始に失敗した場合は、エラーをスローします。
 * 
 * @returns Google認証ページへのリダイレクトを実行します。
 * @throws Googleサインインの開始に失敗した場合にエラーをスローします。
 */
export async function signInWithGoogle() {
    let redirectUrl = "";

    try {
        const adminClient = await createAdminClient();
        const account = new Account(adminClient);

        const origin = env.SITE_URL || "";

        redirectUrl = await account.createOAuth2Token(
            OAuthProvider.Google,
            `${origin}signIn/callback/google`,
            `${origin}signIn/`
        );
    } catch (error) {
        throw new Error('Failed to initiate Google sign-in. \nError detail: \n' + error);
    }

    return redirect(redirectUrl);
}