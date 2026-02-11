"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { MonthlyAsset } from "@/types";
import { formatMonthLabel } from "@/lib/analysis";

type Props = {
    assets: MonthlyAsset[];
};

export default function AssetTrendChart({ assets }: Props) {
    if (assets.length < 2) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">
                    資産推移グラフ
                </h3>
                <p className="text-sm text-gray-400 py-8 text-center">
                    2ヶ月以上のデータが必要です
                </p>
            </div>
        );
    }

    const data = assets.map((a) => ({
        label: formatMonthLabel(a.month).replace(/^\d{4}年/, ""),
        amount: a.amount,
    }));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formatTooltip = (value: any) => [
        `¥${Number(value ?? 0).toLocaleString()}`,
        "総資産",
    ];

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
                資産推移グラフ
            </h3>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                    <YAxis
                        tick={{ fontSize: 12 }}
                        tickFormatter={(v) => `${(v / 10000).toFixed(0)}万`}
                    />
                    <Tooltip formatter={formatTooltip} />
                    <Line
                        type="monotone"
                        dataKey="amount"
                        stroke="#6366f1"
                        strokeWidth={2}
                        dot={{ r: 4, fill: "#6366f1" }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
