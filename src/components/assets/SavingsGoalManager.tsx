"use client";

import { useState, FormEvent } from "react";
import { SavingsGoal, MonthlyAsset } from "@/types";
import { formatYen } from "@/lib/analysis";

type Props = {
    goal: SavingsGoal | null;
    latestAsset: MonthlyAsset | null;
    onSet: (goal: SavingsGoal | null) => void;
};

export default function SavingsGoalManager({
    goal,
    latestAsset,
    onSet,
}: Props) {
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(goal?.name || "");
    const [target, setTarget] = useState(
        goal ? String(goal.targetAmount) : ""
    );

    const currentAmount = latestAsset?.amount || 0;
    const progress = goal && goal.targetAmount > 0
        ? Math.min((currentAmount / goal.targetAmount) * 100, 100)
        : 0;
    const achieved = goal && currentAmount >= goal.targetAmount;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const num = Number(target);
        if (!name.trim() || isNaN(num) || num <= 0) return;

        onSet({ name: name.trim(), targetAmount: Math.floor(num) });
        setEditing(false);
    };

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-4">
            <h3 className="text-sm font-semibold text-gray-500">貯金目標</h3>

            {goal && !editing ? (
                <div className="space-y-3">
                    <div className="text-center py-3">
                        <p className="text-sm text-gray-500 mb-1">{goal.name}</p>
                        <p className="text-2xl font-bold text-gray-800">
                            {formatYen(currentAmount)}{" "}
                            <span className="text-sm font-normal text-gray-400">
                                / {formatYen(goal.targetAmount)}
                            </span>
                        </p>
                    </div>

                    {/* プログレスバー */}
                    <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all ${achieved
                                    ? "bg-gradient-to-r from-emerald-400 to-emerald-500"
                                    : "bg-gradient-to-r from-indigo-400 to-indigo-600"
                                }`}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-center text-sm text-gray-500">
                        達成率: {progress.toFixed(1)}%
                    </p>

                    {achieved && (
                        <div className="text-center py-3 bg-emerald-50 rounded-lg">
                            <p className="text-lg">🎉</p>
                            <p className="text-sm font-semibold text-emerald-700">
                                目標達成おめでとうございます！
                            </p>
                        </div>
                    )}

                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                setName(goal.name);
                                setTarget(String(goal.targetAmount));
                                setEditing(true);
                            }}
                            className="flex-1 py-2 bg-gray-100 text-gray-600 font-medium rounded-lg hover:bg-gray-200 transition-colors text-sm"
                        >
                            編集
                        </button>
                        <button
                            onClick={() => onSet(null)}
                            className="px-4 py-2 text-red-400 hover:text-red-600 text-sm transition-colors"
                        >
                            削除
                        </button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">
                            目標名
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="例：100万円貯金"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-500 mb-1">
                            目標金額（円）
                        </label>
                        <input
                            type="number"
                            inputMode="numeric"
                            min="0"
                            step="1"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            placeholder="1000000"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="flex-1 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                        >
                            設定
                        </button>
                        {editing && (
                            <button
                                type="button"
                                onClick={() => setEditing(false)}
                                className="px-4 py-2 text-gray-400 hover:text-gray-600 text-sm"
                            >
                                取消
                            </button>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
}
