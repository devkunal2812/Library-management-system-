import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/hooks/useTheme";
import { ToastProvider } from "@/hooks/useToast";
import { ToastViewport } from "@/components/ToastViewport";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Stacks — Library Management",
  description: "Manage your library's book catalog: add, edit, search, and track availability.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-base font-sans text-ink antialiased">
        <ThemeProvider>
          <ToastProvider>
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
            <ToastViewport />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
