"use client";

import { useState, FormEvent } from "react";
import {
    Transaction,
    TransactionType,
    ExpenseCategory,
    EXPENSE_CATEGORIES,
    CATEGORY_LABELS,
} from "@/types";
import { generateId } from "@/lib/csvParser";
import { format } from "date-fns";

type Props = {
    currentMonth: string;
    onAdd: (tx: Transaction) => void;
};

export default function TransactionForm({ currentMonth, onAdd }: Props) {
    const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
    const [txType, setTxType] = useState<TransactionType>("expense");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState<ExpenseCategory>("food");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setError("");

        if (!date) {
            setError("日付を選択してください");
            return;
        }

        const num = Number(amount);
        if (!amount || isNaN(num) || num <= 0) {
            setError("正の金額を入力してください");
            return;
        }

        if (!Number.isInteger(num)) {
            setError("整数を入力してください");
            return;
        }

        const tx: Transaction = {
            id: generateId(),
            date,
            type: txType,
            amount: num,
            category,
            description: description.trim(),
        };

        onAdd(tx);
        setAmount("");
        setDescription("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-4"
        >
            <h3 className="text-sm font-semibold text-gray-500">収支入力</h3>

            {/* 種別切り替え */}
            <div className="flex gap-2">
                <button
                    type="button"
                    onClick={() => setTxType("income")}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${txType === "income"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                >
                    収入
                </button>
                <button
                    type="button"
                    onClick={() => setTxType("expense")}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${txType === "expense"
                            ? "bg-red-500 text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                >
                    支出
                </button>
            </div>

            {/* 日付 */}
            <div>
                <label className="block text-xs text-gray-500 mb-1">日付</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
            </div>

            {/* 金額 */}
            <div>
                <label className="block text-xs text-gray-500 mb-1">金額（円）</label>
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

            {/* カテゴリ */}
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

            {/* 内容 */}
            <div>
                <label className="block text-xs text-gray-500 mb-1">内容</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="例：昼食、給料"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors text-sm"
            >
                登録
            </button>
        </form>
    );
}
