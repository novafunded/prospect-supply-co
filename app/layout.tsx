import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import PageTransition from "./components/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Prospect Supply Co",
  description: "B2B Lead Data for Agencies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-zinc-950 text-zinc-50 antialiased flex h-screen w-full overflow-hidden`}>
        <AppProvider>
          <Sidebar />
          <main className="flex-1 overflow-hidden relative bg-[#0a0a0a]">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
        </AppProvider>
      </body>
    </html>
  );
}