import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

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
      <body className={`${inter.className} bg-zinc-950 text-zinc-50 antialiased flex h-screen w-full`}>
        
        {/* GLOBAL SIDEBAR */}
        <aside className="w-64 border-r border-zinc-800 bg-[#0a0a0a] flex flex-col shrink-0">
          <div className="h-16 flex items-center px-6 border-b border-zinc-800">
            <span className="text-lg font-bold tracking-tight text-white">
              Prospect <span className="text-blue-500">Supply Co</span>
            </span>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <a href="/" className="block px-4 py-2.5 rounded-md hover:bg-zinc-800/50 hover:text-white text-zinc-400 font-medium transition-colors">
              Dashboard
            </a>
            <a href="/scrape" className="block px-4 py-2.5 rounded-md hover:bg-zinc-800/50 hover:text-white text-zinc-400 font-medium transition-colors">
              Search Leads
            </a>
            <a href="/leads" className="block px-4 py-2.5 rounded-md hover:bg-zinc-800/50 hover:text-white text-zinc-400 font-medium transition-colors">
              My Leads
            </a>
            <a href="/billing" className="block px-4 py-2.5 rounded-md hover:bg-zinc-800/50 hover:text-white text-zinc-400 font-medium transition-colors">
              Billing & Credits
            </a>
            <a href="/settings" className="block px-4 py-2.5 rounded-md hover:bg-zinc-800/50 hover:text-white text-zinc-400 font-medium transition-colors">
              Whitelabel Settings
            </a>
          </nav>
          
          <div className="p-4 border-t border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">A</div>
              <div>
                <p className="text-sm font-medium text-white">Alex</p>
                <p className="text-xs text-zinc-500">Agency Owner</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

      </body>
    </html>
  );
}