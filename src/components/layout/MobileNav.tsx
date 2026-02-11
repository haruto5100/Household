"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { href: "/", label: "ホーム", icon: "📊" },
    { href: "/input", label: "入力", icon: "📝" },
    { href: "/analysis", label: "分析", icon: "📈" },
    { href: "/calendar", label: "暦", icon: "📅" },
    { href: "/settings", label: "設定", icon: "⚙️" },
    { href: "/assets", label: "資産", icon: "💰" },
];

export default function MobileNav() {
    const pathname = usePathname();

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
            <ul className="flex justify-around">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`flex flex-col items-center py-2 px-1 text-xs transition-colors ${isActive
                                        ? "text-indigo-600"
                                        : "text-gray-400 hover:text-gray-600"
                                    }`}
                            >
                                <span className="text-lg mb-0.5">{item.icon}</span>
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
