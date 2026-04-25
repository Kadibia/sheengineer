import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "She-Engineer AI",
  description: "Mentorship platform for women in engineering",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-blue-900 text-white p-4">
          <div className="container mx-auto flex justify-between">
            <a href="/" className="font-bold">She-Engineer AI</a>
            <div className="space-x-4">
              <a href="/login">Login</a>
              <a href="/register">Register</a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
