import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/nav/Sidebar";

export const metadata: Metadata = {
  title: "Dash Starter",
  description: "FastAPI + Next.js + Tremor dashboard starter",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased dark:bg-gray-950">
      <body className="flex h-screen overflow-hidden bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </body>
    </html>
  );
}
