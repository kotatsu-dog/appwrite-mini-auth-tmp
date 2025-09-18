import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
    subsets: ["latin"],
    weight: ["400", "700"],
    variable: "--font-noto-sans-jp",
    display: "swap",
})

export const metadata: Metadata = {
    title: "ログイン - StepNote",
    description: "ログインページです。",
};

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className={`${notoSansJP.variable} font-sans`}>
                {children}
            </body>
        </html>
    );
}
