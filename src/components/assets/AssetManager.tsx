"use client";

import { useState, FormEvent } from "react";
import { MonthlyAsset } from "@/types";
import { formatYen, formatMonthLabel } from "@/lib/analysis";

type Props = {
    monthlyAssets: MonthlyAsset[];
    currentMonth: string;
    onSet: (asset: MonthlyAsset) => void;
};

export default function AssetManager({
    monthlyAssets,
    currentMonth,
    onSet,
}: Props) {
    const currentAsset = monthlyAssets.find((a) => a.month === currentMonth);
    const [amount, setAmount] = useState(
        currentAsset ? String(currentAsset.amount) : ""
    );
    const [editing, setEditing] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const num = Number(amount);
        if (isNaN(num) || num < 0) return;

        onSet({ month: currentMonth, amount: Math.floor(num) });
        setEditing(false);
    };

    const latestAsset =
        monthlyAssets.length > 0
            ? monthlyAssets[monthlyAssets.length - 1]
            : null;

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-4">
            <h3 className="text-sm font-semibold text-gray-500">総資産管理</h3>

            {/* 現在の総資産 */}
            <div className="text-center py-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">最新の総資産</p>
                <p className="text-3xl font-bold text-gray-800">
                    {latestAsset ? formatYen(latestAsset.amount) : "未登録"}
                </p>
                {latestAsset && (
                    <p className="text-xs text-gray-400 mt-1">
                        {formatMonthLabel(latestAsset.month)}時点
                    </p>
                )}
            </div>

            {/* 月末資産入力 */}
            <div className="border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500 mb-2">
                    {formatMonthLabel(currentMonth)}の総資産を入力
                </p>
                {editing ? (
                    <form onSubmit={handleSubmit} className="flex gap-2">
                        <input
                            type="number"
                            inputMode="numeric"
                            min="0"
                            step="1"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                            autoFocus
                        />
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                        >
                            保存
                        </button>
                        <button
                            type="button"
                            onClick={() => setEditing(false)}
                            className="px-3 py-2 text-gray-400 hover:text-gray-600 text-sm"
                        >
                            取消
                        </button>
                    </form>
                ) : (
                    <button
                        onClick={() => {
                            setAmount(currentAsset ? String(currentAsset.amount) : "");
                            setEditing(true);
                        }}
                        className="w-full py-2 bg-gray-100 text-gray-600 font-medium rounded-lg hover:bg-gray-200 transition-colors text-sm"
                    >
                        {currentAsset
                            ? `${formatYen(currentAsset.amount)} を編集`
                            : "資産額を登録"}
                    </button>
                )}
            </div>

            {/* 資産履歴 */}
            {monthlyAssets.length > 0 && (
                <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-500 mb-2">資産履歴</p>
                    <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {[...monthlyAssets].reverse().map((a) => (
                            <div
                                key={a.month}
                                className="flex justify-between text-sm py-1"
                            >
                                <span className="text-gray-500">
                                    {formatMonthLabel(a.month)}
                                </span>
                                <span className="font-semibold text-gray-700">
                                    {formatYen(a.amount)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
