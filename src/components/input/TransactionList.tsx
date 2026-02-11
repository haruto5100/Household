"use client";

import { Transaction, CATEGORY_LABELS } from "@/types";
import { formatYen } from "@/lib/analysis";

type Props = {
    transactions: Transaction[];
    onDelete: (id: string) => void;
};

export default function TransactionList({ transactions, onDelete }: Props) {
    const sorted = [...transactions].sort(
        (a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)
    );

    if (sorted.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">取引一覧</h3>
                <p className="text-sm text-gray-400 py-4 text-center">
                    この月の取引はありません
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
                取引一覧（{sorted.length}件）
            </h3>
            <div className="divide-y divide-gray-50">
                {sorted.map((tx) => (
                    <div
                        key={tx.id}
                        className="flex items-center justify-between py-2.5 group"
                    >
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                                <span className="text-xs text-gray-400">{tx.date}</span>
                                <span
                                    className={`text-xs px-1.5 py-0.5 rounded font-medium ${tx.type === "income"
                                            ? "bg-blue-50 text-blue-600"
                                            : "bg-red-50 text-red-500"
                                        }`}
                                >
                                    {tx.type === "income" ? "収入" : "支出"}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {CATEGORY_LABELS[tx.category]}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span
                                    className={`text-sm font-semibold ${tx.type === "income" ? "text-blue-600" : "text-red-500"
                                        }`}
                                >
                                    {tx.type === "income" ? "+" : "-"}
                                    {formatYen(tx.amount)}
                                </span>
                                {tx.description && (
                                    <span className="text-xs text-gray-500 truncate">
                                        {tx.description}
                                    </span>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={() => onDelete(tx.id)}
                            className="text-gray-300 hover:text-red-400 transition-colors ml-2 opacity-0 group-hover:opacity-100 text-sm"
                            title="削除"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
