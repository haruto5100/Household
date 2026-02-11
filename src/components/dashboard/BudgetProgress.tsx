"use client";

import { formatYen } from "@/lib/analysis";

type ProgressItem = {
    category: string;
    label: string;
    budget: number;
    spent: number;
    percentage: number;
    status: "safe" | "warning" | "danger";
};

type Props = {
    items: ProgressItem[];
};

const STATUS_COLORS = {
    safe: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-red-500",
};

const STATUS_BG = {
    safe: "bg-emerald-50",
    warning: "bg-amber-50",
    danger: "bg-red-50",
};

export default function BudgetProgress({ items }: Props) {
    if (items.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">予算進捗</h3>
                <p className="text-sm text-gray-400 py-4 text-center">
                    予算が未設定です（設定画面から設定できます）
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">予算進捗</h3>
            <div className="space-y-3">
                {items.map((item) => (
                    <div key={item.category}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">
                                {item.label}
                            </span>
                            <span className="text-xs text-gray-500">
                                {formatYen(item.spent)} / {formatYen(item.budget)}
                            </span>
                        </div>
                        <div className={`w-full h-2.5 rounded-full ${STATUS_BG[item.status]}`}>
                            <div
                                className={`h-full rounded-full transition-all ${STATUS_COLORS[item.status]}`}
                                style={{ width: `${Math.min(item.percentage, 100)}%` }}
                            />
                        </div>
                        {item.status === "danger" && (
                            <p className="text-xs text-red-500 mt-1">⚠ 予算を超過しています</p>
                        )}
                        {item.status === "warning" && (
                            <p className="text-xs text-amber-600 mt-1">
                                ⚠ 予算の80%を超えています
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
