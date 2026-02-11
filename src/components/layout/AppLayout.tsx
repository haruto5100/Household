"use client";

import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import MonthSelector from "./MonthSelector";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
                    <div className="md:hidden px-4 pt-3">
                        <h1 className="text-base font-bold text-gray-800">
                            📒 Household Insight
                        </h1>
                    </div>
                    <MonthSelector />
                </header>
                <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6 overflow-auto">
                    {children}
                </main>
            </div>
            <MobileNav />
        </div>
    );
}
