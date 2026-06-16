import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "经典电影",
  description: "浏览经典电影，寻找你的最爱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <Link href="/" className="text-xl font-bold tracking-tight">
              经典电影
            </Link>
            <nav className="flex items-center gap-6 text-sm text-zinc-400">
              <Link href="/" className="transition-colors hover:text-white">
                首页
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/5 py-8 text-center text-sm text-zinc-600">
          Classic Movies Collection
        </footer>
      </body>
    </html>
  );
}
