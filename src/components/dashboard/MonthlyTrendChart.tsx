"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { Transaction } from "@/types";
import {
    getTransactionsForMonth,
    getMonthlyIncome,
    getMonthlyExpense,
    getPrevMonth,
    formatMonthLabel,
} from "@/lib/analysis";

type Props = {
    transactions: Transaction[];
    currentMonth: string;
    months?: number;
};

export default function MonthlyTrendChart({
    transactions,
    currentMonth,
    months = 6,
}: Props) {
    const data: { month: string; label: string; income: number; expense: number }[] = [];
    let month = currentMonth;

    for (let i = 0; i < months; i++) {
        const monthTx = getTransactionsForMonth(transactions, month);
        data.unshift({
            month,
            label: formatMonthLabel(month).replace(/^\d{4}年/, ""),
            income: getMonthlyIncome(monthTx),
            expense: getMonthlyExpense(monthTx),
        });
        month = getPrevMonth(month);
    }

    const hasData = data.some((d) => d.income > 0 || d.expense > 0);

    if (!hasData) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">
                    月次推移
                </h3>
                <p className="text-sm text-gray-400 py-8 text-center">
                    データがありません
                </p>
            </div>
        );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatTooltip = (value: any, name: any) => [
        `¥${Number(value ?? 0).toLocaleString()}`,
        name === "income" ? "収入" : "支出",
    ];

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">月次推移</h3>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                    <YAxis
                        tick={{ fontSize: 12 }}
                        tickFormatter={(v) => `${(v / 10000).toFixed(0)}万`}
                    />
                    <Tooltip formatter={formatTooltip} />
                    <Legend
                        formatter={(value) => (value === "income" ? "収入" : "支出")}
                    />
                    <Line
                        type="monotone"
                        dataKey="income"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                    />
                    <Line
                        type="monotone"
                        dataKey="expense"
                        stroke="#ef4444"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
