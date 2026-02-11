"use client";

import { useState, FormEvent } from "react";
import {
    FixedExpense,
    ExpenseCategory,
    EXPENSE_CATEGORIES,
    CATEGORY_LABELS,
} from "@/types";
import { generateId } from "@/lib/csvParser";
import { formatYen } from "@/lib/analysis";

type Props = {
    fixedExpenses: FixedExpense[];
    onAdd: (fe: FixedExpense) => void;
    onDelete: (id: string) => void;
};

export default function FixedExpenseManager({
    fixedExpenses,
    onAdd,
    onDelete,
}: Props) {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState<ExpenseCategory>("housing");
    const [error, setError] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("名称を入力してください");
            return;
        }

        const num = Number(amount);
        if (!amount || isNaN(num) || num <= 0) {
            setError("正の金額を入力してください");
            return;
        }

        onAdd({
            id: generateId(),
            name: name.trim(),
            amount: Math.floor(num),
            category,
        });

        setName("");
        setAmount("");
    };

    const total = fixedExpenses.reduce((s, f) => s + f.amount, 0);

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-4">
            <h3 className="text-sm font-semibold text-gray-500">固定費設定</h3>
            <p className="text-xs text-gray-400">
                毎月自動で支出に計上されます
            </p>

            {/* 一覧 */}
            {fixedExpenses.length > 0 && (
                <div className="divide-y divide-gray-50">
                    {fixedExpenses.map((fe) => (
                        <div
                            key={fe.id}
                            className="flex items-center justify-between py-2 group"
                        >
                            <div>
                                <span className="text-sm text-gray-700">{fe.name}</span>
                                <span className="text-xs text-gray-400 ml-2">
                                    {CATEGORY_LABELS[fe.category]}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-red-500">
                                    {formatYen(fe.amount)}
                                </span>
                                <button
                                    onClick={() => onDelete(fe.id)}
                                    className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-sm"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))}
                    <div className="pt-2 text-right">
                        <span className="text-xs text-gray-400">月額合計: </span>
                        <span className="text-sm font-bold text-gray-700">
                            {formatYen(total)}
                        </span>
                    </div>
                </div>
            )}

            {/* 追加フォーム */}
            <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">名称</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="例：家賃"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">金額</label>
                        <input
                            type="number"
                            inputMode="numeric"
                            min="0"
                            step="1"
                            value={amount}
                            onChange={(e) => { setAmount(e.target.value); setError(""); }}
                            placeholder="0"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-xs text-gray-500 mb-1">カテゴリ</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                    >
                        {EXPENSE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                                {CATEGORY_LABELS[cat]}
                            </option>
                        ))}
                    </select>
                </div>
                {error && <p className="text-xs text-red-500">{error}</p>}
                <button
                    type="submit"
                    className="w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                >
                    固定費を追加
                </button>
            </form>
        </div>
    );
}
