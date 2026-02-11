"use client";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";
import { CATEGORY_COLORS } from "@/types";

type CategoryData = {
    category: string;
    label: string;
    amount: number;
};

type Props = {
    data: CategoryData[];
};

export default function ExpensePieChart({ data }: Props) {
    if (data.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">
                    支出内訳
                </h3>
                <p className="text-sm text-gray-400 py-8 text-center">
                    データがありません
                </p>
            </div>
        );
    }

    const chartData = data.map((d) => ({
        name: d.label,
        value: d.amount,
        color: CATEGORY_COLORS[d.category] || "#6b7280",
    }));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const renderLabel = (props: any) => {
        const { name, percent } = props;
        return `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`;
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatTooltip = (value: any) => `¥${Number(value ?? 0).toLocaleString()}`;

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">支出内訳</h3>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={renderLabel}
                        labelLine={true}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
