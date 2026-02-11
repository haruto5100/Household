"use client";

import { formatYen } from "@/lib/analysis";

type Props = {
    income: number;
    expense: number;
};

export default function MonthlySummary({ income, expense }: Props) {
    const balance = income - expense;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-xs text-gray-400 mb-1">収入</p>
                <p className="text-xl font-bold text-blue-600">
                    {formatYen(income)}
                </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-xs text-gray-400 mb-1">支出</p>
                <p className="text-xl font-bold text-red-500">
                    {formatYen(expense)}
                </p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <p className="text-xs text-gray-400 mb-1">収支差額</p>
                <p
                    className={`text-xl font-bold ${balance >= 0 ? "text-emerald-600" : "text-red-500"
                        }`}
                >
                    {balance >= 0 ? "+" : ""}
                    {formatYen(balance)}
                </p>
            </div>
        </div>
    );
}
