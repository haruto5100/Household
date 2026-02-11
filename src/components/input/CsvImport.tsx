"use client";

import { useState, useRef } from "react";
import { parseCsv, CsvParseResult } from "@/lib/csvParser";
import { Transaction } from "@/types";

type Props = {
    onImport: (transactions: Transaction[]) => void;
};

export default function CsvImport({ onImport }: Props) {
    const [result, setResult] = useState<CsvParseResult | null>(null);
    const [fileName, setFileName] = useState("");
    const fileRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);

        const reader = new FileReader();
        reader.onload = (ev) => {
            const text = ev.target?.result as string;
            const parsed = parseCsv(text);
            setResult(parsed);
        };
        reader.readAsText(file);
    };

    const handleImport = () => {
        if (result && result.transactions.length > 0) {
            onImport(result.transactions);
            setResult(null);
            setFileName("");
            if (fileRef.current) fileRef.current.value = "";
        }
    };

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-semibold text-gray-500 mb-3">
                CSVインポート
            </h3>
            <p className="text-xs text-gray-400 mb-3">
                形式: date,type,amount,category,description
            </p>

            <input
                ref={fileRef}
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-500 
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-lg file:border-0
                   file:text-sm file:font-medium
                   file:bg-indigo-50 file:text-indigo-700
                   hover:file:bg-indigo-100 file:cursor-pointer"
            />

            {result && (
                <div className="mt-3 space-y-2">
                    <p className="text-sm text-gray-700">
                        ファイル: {fileName} — {result.transactions.length}件の取引を検出
                    </p>

                    {result.errors.length > 0 && (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                            <p className="text-xs font-semibold text-amber-700 mb-1">
                                ⚠ {result.errors.length}件の警告
                            </p>
                            <ul className="text-xs text-amber-600 space-y-0.5 max-h-24 overflow-y-auto">
                                {result.errors.map((err, i) => (
                                    <li key={i}>{err}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {result.transactions.length > 0 && (
                        <button
                            onClick={handleImport}
                            className="w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                        >
                            {result.transactions.length}件をインポート
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
