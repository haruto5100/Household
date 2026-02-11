"use client";

import { useMemo, useState } from "react";
import { Transaction, CATEGORY_LABELS } from "@/types";
import { getDailyExpenses, formatYen } from "@/lib/analysis";

type Props = {
    transactions: Transaction[];
    currentMonth: string;
};

export default function ExpenseCalendar({ transactions, currentMonth }: Props) {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const dailyExpenses = useMemo(
        () => getDailyExpenses(transactions),
        [transactions]
    );

    // カレンダーのグリッドを生成
    const calendarDays = useMemo(() => {
        const [year, month] = currentMonth.split("-").map(Number);
        const firstDay = new Date(year, month - 1, 1);
        const lastDay = new Date(year, month, 0);
        const daysInMonth = lastDay.getDate();
        const startDayOfWeek = firstDay.getDay(); // 0=日曜

        const days: (number | null)[] = [];

        // 先頭の空白
        for (let i = 0; i < startDayOfWeek; i++) {
            days.push(null);
        }

        // 日付
        for (let d = 1; d <= daysInMonth; d++) {
            days.push(d);
        }

        return days;
    }, [currentMonth]);

    const getDateStr = (day: number) => {
        const [year, month] = currentMonth.split("-");
        return `${year}-${month}-${String(day).padStart(2, "0")}`;
    };

    // 選択日のトランザクション
    const selectedTransactions = selectedDate
        ? transactions.filter((t) => t.date === selectedDate)
        : [];

    const weekDays = ["日", "月", "火", "水", "木", "金", "土"];

    return (
        <div className="space-y-4">
            {/* カレンダーグリッド */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <div className="grid grid-cols-7 gap-1 mb-2">
                    {weekDays.map((d, i) => (
                        <div
                            key={d}
                            className={`text-center text-xs font-medium py-1 ${i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-gray-400"
                                }`}
                        >
                            {d}
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((day, idx) => {
                        if (day === null) {
                            return <div key={`empty-${idx}`} />;
                        }

                        const dateStr = getDateStr(day);
                        const expense = dailyExpenses.get(dateStr) || 0;
                        const isSelected = selectedDate === dateStr;
                        const dayOfWeek = new Date(dateStr).getDay();

                        return (
                            <button
                                key={day}
                                onClick={() =>
                                    setSelectedDate(isSelected ? null : dateStr)
                                }
                                className={`p-1 rounded-lg text-center min-h-[52px] transition-colors ${isSelected
                                        ? "bg-indigo-100 ring-2 ring-indigo-400"
                                        : "hover:bg-gray-50"
                                    }`}
                            >
                                <div
                                    className={`text-sm ${dayOfWeek === 0
                                            ? "text-red-500"
                                            : dayOfWeek === 6
                                                ? "text-blue-500"
                                                : "text-gray-700"
                                        }`}
                                >
                                    {day}
                                </div>
                                {expense > 0 && (
                                    <div className="text-[10px] text-red-400 font-medium mt-0.5 truncate">
                                        {expense >= 10000
                                            ? `${(expense / 10000).toFixed(1)}万`
                                            : `¥${expense.toLocaleString()}`}
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* 選択日の詳細 */}
            {selectedDate && (
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                    <h3 className="text-sm font-semibold text-gray-500 mb-3">
                        {selectedDate} の取引
                    </h3>
                    {selectedTransactions.length === 0 ? (
                        <p className="text-sm text-gray-400">取引がありません</p>
                    ) : (
                        <div className="divide-y divide-gray-50">
                            {selectedTransactions.map((tx) => (
                                <div key={tx.id} className="flex justify-between py-2">
                                    <div>
                                        <span
                                            className={`text-xs px-1.5 py-0.5 rounded font-medium mr-2 ${tx.type === "income"
                                                    ? "bg-blue-50 text-blue-600"
                                                    : "bg-red-50 text-red-500"
                                                }`}
                                        >
                                            {tx.type === "income" ? "収入" : "支出"}
                                        </span>
                                        <span className="text-xs text-gray-400">
                                            {CATEGORY_LABELS[tx.category]}
                                        </span>
                                        {tx.description && (
                                            <span className="text-xs text-gray-500 ml-2">
                                                {tx.description}
                                            </span>
                                        )}
                                    </div>
                                    <span
                                        className={`text-sm font-semibold ${tx.type === "income" ? "text-blue-600" : "text-red-500"
                                            }`}
                                    >
                                        {formatYen(tx.amount)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
