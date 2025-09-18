import { signInWithGoogle } from "@/lib/auth";

export function GoogleAuthButton() {
    return (
        <div className="flex items-center justify-center">
            <form action={signInWithGoogle}>
                <button
                    type="submit"
                    className="cursor-pointer"
                >
                    Sign in with Google
                </button>
            </form>
        </div>
    )
}