import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI-Native Quality Engineering · bohewei123",
  description:
    "I build AI-powered testing platforms and reliability tooling—focused on scalable automation, LLM evaluation, flaky test governance, and production-grade quality signals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        {/* Nav */}
        <header className="border-b border-gray-200 dark:border-gray-800">
          <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="font-mono font-semibold text-sm hover:opacity-70 transition-opacity"
            >
              bohewei123
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/#projects" className="hover:underline underline-offset-4">
                Projects
              </Link>
              <Link href="/blog/" className="hover:underline underline-offset-4">
                Blog
              </Link>
              <a
                href="https://github.com/bohewei123"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                GitHub
              </a>
            </div>
          </nav>
        </header>

        {/* Main */}
        <main className="flex-1 w-full">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 py-6">
          © {new Date().getFullYear()} bohewei123 · Built with Next.js · Hosted on GitHub Pages
        </footer>
      </body>
    </html>
  );
}
