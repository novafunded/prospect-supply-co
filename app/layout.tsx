"use client";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

// Note: We removed the `metadata` export here because this is now a Client Component.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/" },
    { name: "Search Leads", href: "/scrape" },
    { name: "My Leads", href: "/leads" },
    { name: "Billing & Credits", href: "/billing" },
    { name: "Whitelabel Settings", href: "/settings" },
  ];

  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-50 antialiased flex h-screen w-full overflow-hidden`}>
        
        {/* GLOBAL SIDEBAR */}
        <aside className="w-64 border-r border-zinc-800 bg-[#0a0a0a] flex flex-col shrink-0">
          <div className="h-16 flex items-center px-6 border-b border-zinc-800">
            <Link href="/" className="text-lg font-bold tracking-tight text-white hover:opacity-80 transition-opacity">
              Prospect <span className="text-blue-500">Supply Co</span>
            </Link>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className={`block px-4 py-2.5 rounded-md font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-zinc-800/80 text-white shadow-[inset_2px_0_0_0_#3b82f6]" // The blue line on the left
                      : "text-zinc-400 hover:bg-zinc-800/30 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          
          <div className="p-4 border-t border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(59,130,246,0.5)]">A</div>
              <div>
                <p className="text-sm font-medium text-white">Alex</p>
                <p className="text-xs text-zinc-500">Agency Owner</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto relative">
          {children}
        </main>

      </body>
    </html>
  );
}