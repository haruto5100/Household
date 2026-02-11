"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { href: "/", label: "ダッシュボード", icon: "📊" },
    { href: "/input", label: "入力", icon: "📝" },
    { href: "/analysis", label: "分析", icon: "📈" },
    { href: "/calendar", label: "カレンダー", icon: "📅" },
    { href: "/settings", label: "設定", icon: "⚙️" },
    { href: "/assets", label: "資産", icon: "💰" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex md:flex-col w-56 bg-white border-r border-gray-200 min-h-screen">
            <div className="p-5 border-b border-gray-100">
                <h1 className="text-lg font-bold text-gray-800">
                    📒 Household Insight
                </h1>
                <p className="text-xs text-gray-400 mt-0.5">家計簿アプリ</p>
            </div>
            <nav className="flex-1 p-3">
                <ul className="space-y-1">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                            ? "bg-indigo-50 text-indigo-700"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                                        }`}
                                >
                                    <span className="text-base">{item.icon}</span>
                                    {item.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
}
