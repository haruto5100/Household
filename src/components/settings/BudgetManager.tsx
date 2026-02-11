"use client";

import { useState } from "react";
import {
    Budget,
    ExpenseCategory,
    EXPENSE_CATEGORIES,
    CATEGORY_LABELS,
} from "@/types";
import { formatYen } from "@/lib/analysis";

type Props = {
    budgets: Budget[];
    onSet: (budget: Budget) => void;
};

export default function BudgetManager({ budgets, onSet }: Props) {
    const [editingCategory, setEditingCategory] =
        useState<ExpenseCategory | null>(null);
    const [editAmount, setEditAmount] = useState("");

    const handleSave = (category: ExpenseCategory) => {
        const num = Number(editAmount);
        if (isNaN(num) || num < 0) return;

        onSet({ category, amount: Math.floor(num) });
        setEditingCategory(null);
        setEditAmount("");
    };

    const startEdit = (category: ExpenseCategory, currentAmount: number) => {
        setEditingCategory(category);
        setEditAmount(currentAmount > 0 ? String(currentAmount) : "");
    };

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
                カテゴリ別予算設定
            </h3>
            <p className="text-xs text-gray-400 mb-4">
                月ごとの支出予算を設定できます
            </p>

            <div className="space-y-3">
                {EXPENSE_CATEGORIES.map((cat) => {
                    const budget = budgets.find((b) => b.category === cat);
                    const amount = budget?.amount || 0;
                    const isEditing = editingCategory === cat;

                    return (
                        <div
                            key={cat}
                            className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"
                        >
                            <span className="text-sm font-medium text-gray-700">
                                {CATEGORY_LABELS[cat]}
                            </span>

                            {isEditing ? (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        inputMode="numeric"
                                        min="0"
                                        step="1000"
                                        value={editAmount}
                                        onChange={(e) => setEditAmount(e.target.value)}
                                        className="w-28 px-2 py-1 border border-gray-300 rounded text-sm text-right text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                        placeholder="0"
                                        autoFocus
                                    />
                                    <button
                                        onClick={() => handleSave(cat)}
                                        className="text-xs px-2 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                                    >
                                        保存
                                    </button>
                                    <button
                                        onClick={() => setEditingCategory(null)}
                                        className="text-xs px-2 py-1 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        取消
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => startEdit(cat, amount)}
                                    className="text-sm text-gray-600 hover:text-indigo-600 transition-colors"
                                >
                                    {amount > 0 ? formatYen(amount) : "未設定"}
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
