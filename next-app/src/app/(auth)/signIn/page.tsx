import { GoogleAuthButton } from "@/component/auth/GoogleAuthButton";
import { getLoggedInUser } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function SignInPage() {
    const user = await getLoggedInUser();
    if (user) redirect("/");

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
                <div className="flex flex-col items-center gap-4 mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">ログイン・登録</h1>
                    <p className="text-md text-gray-500">続行するにはGoogleでログインしてください</p>
                </div>
                <div className="w-full">
                    <GoogleAuthButton />
                    <div className="mt-8 text-center text-sm text-gray-500">
                        アカウント登録いただいた際は、<br />
                        {/* privacy policies */}
                        <Link href="https://ducks-itch-lp4.craft.me/EzliiGZhgoMSF5" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                            プライバシーポリシー
                        </Link>と
                        <Link href="https://ducks-itch-lp4.craft.me/DEV9o6kFTlutrb" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                            利用規約
                        </Link>に同意するものとします。
                    </div>
                </div>
            </div>
        </div>
    )
}