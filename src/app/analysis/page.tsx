"use client";

import { useMemo } from "react";
import { useAppState } from "@/hooks/useAppState";
import ExpensePieChart from "@/components/dashboard/ExpensePieChart";
import MonthlyTrendChart from "@/components/dashboard/MonthlyTrendChart";
import BudgetProgress from "@/components/dashboard/BudgetProgress";
import FeedbackMessage from "@/components/dashboard/FeedbackMessage";
import {
    getTransactionsForMonth,
    getMonthlyIncome,
    getMonthlyExpense,
    getExpenseByCategory,
    getBudgetProgress,
    generateFeedback,
    getPrevMonth,
    formatYen,
    formatMonthLabel,
} from "@/lib/analysis";
import { CATEGORY_LABELS, CATEGORY_COLORS } from "@/types";

export default function AnalysisPage() {
    const { state } = useAppState();

    const currentMonth = state.currentMonth;
    const prevMonth = getPrevMonth(currentMonth);

    const monthTx = useMemo(
        () => getTransactionsForMonth(state.transactions, currentMonth),
        [state.transactions, currentMonth]
    );
    const prevMonthTx = useMemo(
        () => getTransactionsForMonth(state.transactions, prevMonth),
        [state.transactions, prevMonth]
    );

    const income = getMonthlyIncome(monthTx);
    const expense = getMonthlyExpense(monthTx);
    const prevIncome = getMonthlyIncome(prevMonthTx);
    const prevExpense = getMonthlyExpense(prevMonthTx);

    const categoryData = useMemo(
        () => getExpenseByCategory(monthTx),
        [monthTx]
    );
    const prevCategoryData = useMemo(
        () => getExpenseByCategory(prevMonthTx),
        [prevMonthTx]
    );
    const budgetProgress = useMemo(
        () => getBudgetProgress(monthTx, state.budgets),
        [monthTx, state.budgets]
    );
    const feedback = useMemo(
        () => generateFeedback(monthTx, prevMonthTx),
        [monthTx, prevMonthTx]
    );

    return (
        <div className="space-y-4 max-w-4xl mx-auto">
            <h2 className="text-lg font-bold text-gray-800">月次分析</h2>

            {/* 前月比較サマリー */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-4">
                    前月比較
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs text-gray-400 mb-2">
                            {formatMonthLabel(currentMonth)}
                        </p>
                        <div className="space-y-1">
                            <p className="text-sm">
                                収入:{" "}
                                <span className="font-semibold text-blue-600">
                                    {formatYen(income)}
                                </span>
                            </p>
                            <p className="text-sm">
                                支出:{" "}
                                <span className="font-semibold text-red-500">
                                    {formatYen(expense)}
                                </span>
                            </p>
                            <p className="text-sm">
                                収支:{" "}
                                <span
                                    className={`font-semibold ${income - expense >= 0
                                            ? "text-emerald-600"
                                            : "text-red-500"
                                        }`}
                                >
                                    {formatYen(income - expense)}
                                </span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 mb-2">
                            {formatMonthLabel(prevMonth)}
                        </p>
                        <div className="space-y-1">
                            <p className="text-sm">
                                収入:{" "}
                                <span className="font-semibold text-blue-600">
                                    {formatYen(prevIncome)}
                                </span>
                            </p>
                            <p className="text-sm">
                                支出:{" "}
                                <span className="font-semibold text-red-500">
                                    {formatYen(prevExpense)}
                                </span>
                            </p>
                            <p className="text-sm">
                                収支:{" "}
                                <span
                                    className={`font-semibold ${prevIncome - prevExpense >= 0
                                            ? "text-emerald-600"
                                            : "text-red-500"
                                        }`}
                                >
                                    {formatYen(prevIncome - prevExpense)}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <FeedbackMessage messages={feedback} />

            {/* カテゴリ別比較 */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">
                    カテゴリ別支出比較
                </h3>
                {categoryData.length > 0 ? (
                    <div className="space-y-2">
                        {categoryData.map((cat) => {
                            const prev = prevCategoryData.find(
                                (p) => p.category === cat.category
                            );
                            const diff = cat.amount - (prev?.amount || 0);
                            return (
                                <div
                                    key={cat.category}
                                    className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0"
                                >
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{
                                                backgroundColor:
                                                    CATEGORY_COLORS[cat.category] || "#6b7280",
                                            }}
                                        />
                                        <span className="text-sm text-gray-700">{cat.label}</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-sm font-semibold text-gray-700">
                                            {formatYen(cat.amount)}
                                        </span>
                                        {prev && (
                                            <span
                                                className={`text-xs ml-2 ${diff > 0
                                                        ? "text-red-400"
                                                        : diff < 0
                                                            ? "text-emerald-500"
                                                            : "text-gray-400"
                                                    }`}
                                            >
                                                {diff > 0 ? "+" : ""}
                                                {formatYen(diff)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-gray-400 py-4 text-center">
                        データがありません
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <ExpensePieChart data={categoryData} />
                <BudgetProgress items={budgetProgress} />
            </div>

            <MonthlyTrendChart
                transactions={state.transactions}
                currentMonth={currentMonth}
            />
        </div>
    );
}
