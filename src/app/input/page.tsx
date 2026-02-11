"use client";

import { useMemo } from "react";
import { useAppState } from "@/hooks/useAppState";
import TransactionForm from "@/components/input/TransactionForm";
import TransactionList from "@/components/input/TransactionList";
import CsvImport from "@/components/input/CsvImport";
import { getTransactionsForMonth } from "@/lib/analysis";

export default function InputPage() {
    const { state, dispatch } = useAppState();

    const monthTx = useMemo(
        () => getTransactionsForMonth(state.transactions, state.currentMonth),
        [state.transactions, state.currentMonth]
    );

    return (
        <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-lg font-bold text-gray-800">入力画面</h2>

            <TransactionForm
                currentMonth={state.currentMonth}
                onAdd={(tx) => dispatch({ type: "ADD_TRANSACTION", payload: tx })}
            />

            <CsvImport
                onImport={(txs) =>
                    dispatch({ type: "IMPORT_TRANSACTIONS", payload: txs })
                }
            />

            <TransactionList
                transactions={monthTx}
                onDelete={(id) =>
                    dispatch({ type: "DELETE_TRANSACTION", payload: id })
                }
            />
        </div>
    );
}
